export type AuthEmailKind = "signup" | "recovery";

const SITE_URL = "https://leonxm.lovable.app";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const copy = {
  signup: {
    subject: "Confirm your LeonXM account",
    preheader: "One quick step before you join the conversation on LeonXM.",
    eyebrow: "WELCOME TO LEONXM",
    heading: "You’re nearly on air.",
    body: "Thanks for creating a LeonXM account. Confirm your email address to finish setting things up and join the live chat on your favourite stations.",
    button: "Verify my account",
    ignore: "Didn’t create a LeonXM account? You can safely ignore this email.",
  },
  recovery: {
    subject: "Reset your LeonXM password",
    preheader: "Choose a new password and get back to your stations.",
    eyebrow: "ACCOUNT RECOVERY",
    heading: "Let’s get you back on air.",
    body: "We received a request to reset the password for your LeonXM account. Use the secure button below to choose a new password.",
    button: "Reset my password",
    ignore: "Didn’t ask to reset your password? You can safely ignore this email; your password will stay unchanged.",
  },
} as const;

export function buildAuthEmail(kind: AuthEmailKind, actionUrl: string) {
  const content = copy[kind];
  const safeUrl = escapeHtml(actionUrl);
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <title>${content.subject}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#ffffff;font-family:Poppins,Arial,sans-serif;color:#202033;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${content.preheader}</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#ffffff;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;border:1px solid #e3e3f0;border-radius:16px;overflow:hidden;border-collapse:separate;">
            <tr>
              <td style="background-color:#0a0a1a;padding:30px 36px;text-align:center;">
                <div style="font-size:30px;line-height:38px;font-weight:900;letter-spacing:-1px;color:#ffffff;">leon<span style="color:#817cff;">XM</span></div>
                <div style="margin-top:6px;font-size:10px;line-height:16px;font-weight:700;letter-spacing:2px;color:#b7b7d6;">FREE ONLINE RADIO &bull; 24/7</div>
              </td>
            </tr>
            <tr>
              <td style="padding:38px 36px 30px;background-color:#ffffff;">
                <p style="margin:0 0 12px;font-size:11px;line-height:16px;font-weight:800;letter-spacing:1.8px;color:#4f46e5;">${content.eyebrow}</p>
                <h1 style="margin:0 0 18px;font-size:28px;line-height:36px;font-weight:800;letter-spacing:-0.5px;color:#141432;">${content.heading}</h1>
                <p style="margin:0 0 28px;font-size:15px;line-height:25px;color:#55556c;">${content.body}</p>
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                  <tr>
                    <td align="center" style="padding-bottom:28px;">
                      <a href="${safeUrl}" style="display:inline-block;background-color:#4f46e5;color:#ffffff;text-decoration:none;font-size:15px;line-height:20px;font-weight:700;padding:15px 28px;border-radius:999px;">${content.button}</a>
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 10px;font-size:12px;line-height:20px;color:#737387;">If the button doesn’t work, copy and paste this link into your browser:</p>
                <p style="margin:0 0 26px;font-size:12px;line-height:20px;word-break:break-all;"><a href="${safeUrl}" style="color:#4f46e5;text-decoration:underline;">${safeUrl}</a></p>
                <p style="margin:0;padding-top:22px;border-top:1px solid #e3e3f0;font-size:12px;line-height:20px;color:#737387;">${content.ignore}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:22px 36px;background-color:#f8f8fc;text-align:center;">
                <p style="margin:0 0 8px;font-size:12px;line-height:18px;color:#737387;">Real radio. Run by real people.</p>
                <p style="margin:0;font-size:11px;line-height:18px;color:#8a8a9b;">
                  <a href="${SITE_URL}" style="color:#4f46e5;text-decoration:none;">LeonXM</a>
                  &nbsp;&bull;&nbsp;
                  <a href="${SITE_URL}/privacy" style="color:#737387;text-decoration:underline;">Privacy</a>
                  &nbsp;&bull;&nbsp;
                  <a href="${SITE_URL}/terms" style="color:#737387;text-decoration:underline;">Terms</a>
                </p>
              </td>
            </tr>
          </table>
          <p style="margin:18px 0 0;font-size:11px;line-height:18px;color:#8a8a9b;">This is an account email, not a newsletter.</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = `${content.heading}\n\n${content.body}\n\n${content.button}: ${actionUrl}\n\n${content.ignore}\n\nLeonXM — Real radio. Run by real people.\n${SITE_URL}`;
  return { subject: content.subject, html, text };
}
