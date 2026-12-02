import { describe, expect, it } from "vitest";
import { buildAuthEmail } from "../../supabase/functions/auth-email-hook/templates";

describe("LeonXM account emails", () => {
  it("uses the supplied account-verification link and clear verification wording", () => {
    const email = buildAuthEmail("signup", "https://leonxm.lovable.app/auth/confirm?token_hash=abc&type=signup");
    expect(email.subject).toBe("Confirm your LeonXM account");
    expect(email.html).toContain("Verify my account");
    expect(email.html).toContain("https://leonxm.lovable.app/auth/confirm?token_hash=abc&amp;type=signup");
    expect(email.text).toContain("https://leonxm.lovable.app/auth/confirm?token_hash=abc&type=signup");
  });

  it("uses the supplied recovery link and explains unsolicited reset emails", () => {
    const email = buildAuthEmail("recovery", "https://leonxm.lovable.app/auth/confirm?token_hash=xyz&type=recovery");
    expect(email.subject).toBe("Reset your LeonXM password");
    expect(email.html).toContain("Reset my password");
    expect(email.html).toContain("your password will stay unchanged");
    expect(email.text).toContain("token_hash=xyz&type=recovery");
  });

  it("escapes HTML-sensitive characters in action links", () => {
    const email = buildAuthEmail("signup", "https://leonxm.lovable.app/?x=<unsafe>&y=\"quoted\"");
    expect(email.html).not.toContain("<unsafe>");
    expect(email.html).toContain("&lt;unsafe&gt;");
    expect(email.html).toContain("&quot;quoted&quot;");
  });
});
