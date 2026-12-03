import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { verifyWebhookRequest } from "npm:@lovable.dev/webhooks-js@0.0.3";
import { z } from "npm:zod@3";
import { buildAuthEmail, type AuthEmailKind } from "./templates.ts";

const RESEND_GATEWAY_URL = "https://connector-gateway.lovable.dev/resend/emails";
const FROM_ADDRESS = "LeonXM <leonxm@itsdefnot.leonfm.se>";
const ALLOWED_ORIGINS = new Set([
  "https://leonxm.lovable.app",
  "https://id-preview--59d042da-3dd3-453b-9991-bed5de7b6e49.lovable.app",
  "http://localhost:8080",
]);

const WebhookSchema = z.object({
  data: z.object({
    email: z.string().email().max(320),
    action_type: z.enum(["signup", "recovery"]),
    url: z.string().url().max(4096),
  }).passthrough(),
}).passthrough();

const EmailField = z.string().trim().toLowerCase().email().max(320);
const PublicRequestSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("signup"),
    email: EmailField,
    password: z.string().min(6).max(128),
    displayName: z.string().trim().max(40).optional().default(""),
    redirectTo: z.string().url().max(2048),
  }),
  z.object({
    action: z.literal("recovery"),
    email: EmailField,
    redirectTo: z.string().url().max(2048),
  }),
]);

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function redirectIsAllowed(action: AuthEmailKind, redirectTo: string): boolean {
  try {
    const url = new URL(redirectTo);
    if (!ALLOWED_ORIGINS.has(url.origin) || url.search || url.hash) return false;
    return action === "recovery" ? url.pathname === "/reset-password" : url.pathname === "/";
  } catch {
    return false;
  }
}

async function keyedHash(secret: string, value: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function deliverEmail(
  recipient: string,
  kind: AuthEmailKind,
  actionUrl: string,
  lovableApiKey: string,
  resendApiKey: string,
) {
  const message = buildAuthEmail(kind, actionUrl);
  const resendResponse = await fetch(RESEND_GATEWAY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${lovableApiKey}`,
      "X-Connection-Api-Key": resendApiKey,
    },
    body: JSON.stringify({
      from: FROM_ADDRESS,
      to: [recipient],
      subject: message.subject,
      html: message.html,
      text: message.text,
    }),
  });

  if (!resendResponse.ok) {
    const details = await resendResponse.text();
    console.error(`Resend request failed [${resendResponse.status}]: ${details}`);
    return jsonResponse(
      { error: "Account email delivery failed", status: resendResponse.status, details },
      resendResponse.status,
    );
  }

  await resendResponse.json();
  return jsonResponse({ ok: true });
}

async function handleWebhook(req: Request, lovableApiKey: string, resendApiKey: string) {
  try {
    const { payload } = await verifyWebhookRequest<unknown>({ req, secret: lovableApiKey });
    const parsed = WebhookSchema.safeParse(payload);
    if (!parsed.success) return jsonResponse({ error: "Unsupported or invalid account email request." }, 400);
    const { email, action_type: actionType, url } = parsed.data.data;
    return await deliverEmail(email, actionType, url, lovableApiKey, resendApiKey);
  } catch (error) {
    const code = error instanceof Error && "code" in error ? String(error.code) : "verification_failed";
    console.error(`Account email webhook rejected: ${code}`);
    return jsonResponse({ error: "Account email request could not be verified." }, 401);
  }
}

async function handlePublicRequest(
  req: Request,
  lovableApiKey: string,
  resendApiKey: string,
  supabaseUrl: string,
  serviceRoleKey: string,
) {
  try {
    const parsed = PublicRequestSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return jsonResponse({ error: "Check the email, password and redirect details." }, 400);
    const input = parsed.data;
    if (!redirectIsAllowed(input.action, input.redirectTo)) {
      return jsonResponse({ error: "The return address is not allowed." }, 400);
    }

    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const forwardedFor = req.headers.get("sb-forwarded-for") ?? req.headers.get("x-forwarded-for") ?? "unknown";
    const networkKey = forwardedFor.split(",")[0].trim().slice(0, 200);
    const [emailKey, ipKey] = await Promise.all([
      keyedHash(lovableApiKey, `email:${input.email}`),
      keyedHash(lovableApiKey, `ip:${networkKey}`),
    ]);
    const [emailLimit, ipLimit] = await Promise.all([
      admin.rpc("consume_auth_email_rate_limit", { _key_hash: emailKey, _limit: 3, _window_seconds: 3600 }),
      admin.rpc("consume_auth_email_rate_limit", { _key_hash: ipKey, _limit: 30, _window_seconds: 3600 }),
    ]);
    if (emailLimit.error || ipLimit.error) throw new Error("Rate-limit check failed");
    if (!emailLimit.data || !ipLimit.data) {
      return jsonResponse({ error: "Too many email requests. Please try again later." }, 429);
    }

    const displayName = input.action === "signup"
      ? input.displayName || input.email.split("@")[0].slice(0, 40)
      : undefined;
    const { data, error } = input.action === "signup"
      ? await admin.auth.admin.generateLink({
          type: "signup",
          email: input.email,
          password: input.password,
          options: { redirectTo: input.redirectTo, data: { display_name: displayName } },
        })
      : await admin.auth.admin.generateLink({
          type: "recovery",
          email: input.email,
          options: { redirectTo: input.redirectTo },
        });

    if (error) {
      const code = "code" in error ? String(error.code) : "";
      if (["user_already_exists", "email_not_found", "user_not_found"].includes(code)) {
        console.log(`No ${input.action} link generated: ${code}`);
        return jsonResponse({ ok: true });
      }
      console.error(`Could not prepare ${input.action} email: ${code || "account_error"}`);
      if (code === "weak_password") {
        return jsonResponse({ error: "That password is too weak or has appeared in a data leak. Choose a longer, unique password." }, 400);
      }
      if (code === "email_address_invalid") {
        return jsonResponse({ error: "That email address can't be used. Try a different one." }, 400);
      }
      return jsonResponse({ error: "We could not prepare that account email. Check your details and try again." }, 400);
    }

    const actionLink = data.properties?.action_link;
    if (!actionLink) return jsonResponse({ error: "We could not prepare that account email." }, 500);
    return await deliverEmail(input.email, input.action, actionLink, lovableApiKey, resendApiKey);
  } catch (error) {
    console.error("Public account email request failed", error instanceof Error ? error.message : "unknown_error");
    return jsonResponse({ error: "We could not send that account email. Please try again." }, 500);
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return jsonResponse({ error: "Method not allowed" }, 405);

  const lovableApiKey = Deno.env.get("LOVABLE_API_KEY");
  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!lovableApiKey || !resendApiKey || !supabaseUrl || !serviceRoleKey) {
    console.error("Account email delivery is not configured.");
    return jsonResponse({ error: "Account email delivery is not configured." }, 500);
  }

  if (req.headers.has("x-lovable-signature")) {
    return handleWebhook(req, lovableApiKey, resendApiKey);
  }
  return handlePublicRequest(req, lovableApiKey, resendApiKey, supabaseUrl, serviceRoleKey);
});
