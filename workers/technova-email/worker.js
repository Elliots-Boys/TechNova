const SUPABASE_URL = "https://maxlbgiomkdfynnjoghs.supabase.co";
const SITE_URL = "https://technova-bmm.pages.dev";
const encoder = new TextEncoder();

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function base64ToBytes(value) {
  const binary = atob(value);
  return Uint8Array.from(binary, char => char.charCodeAt(0));
}

function bytesToBase64(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function constantTimeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let difference = 0;
  for (let i = 0; i < a.length; i++) difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return difference === 0;
}

function getSafeRedirect(redirectTo) {
  try {
    const requested = new URL(redirectTo || SITE_URL, SITE_URL);
    const site = new URL(SITE_URL);
    const isProductionHost = requested.hostname === site.hostname;
    // Cloudflare Pages Preview URLs use one hostname label before the project domain.
    // Keep the production hostname accepted while also allowing this project's previews.
    const isTechNovaPreviewHost =
      /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.technova-bmm\.pages\.dev$/.test(requested.hostname);
    if (requested.protocol !== "https:" || requested.port ||
        (!isProductionHost && !isTechNovaPreviewHost) ||
        requested.username || requested.password) return SITE_URL;
    return requested.toString();
  } catch {
    return SITE_URL;
  }
}

async function verifySupabaseRequest(request, rawBody, secret) {
  const id = request.headers.get("webhook-id");
  const timestamp = request.headers.get("webhook-timestamp");
  const signatures = request.headers.get("webhook-signature");
  if (!id || !timestamp || !signatures || !secret) return false;

  const timestampNumber = Number(timestamp);
  if (!Number.isFinite(timestampNumber) ||
      Math.abs(Date.now() / 1000 - timestampNumber) > 300) return false;

  const encodedSecret = secret.replace(/^v1,/, "").replace(/^whsec_/, "");
  let keyBytes;
  try {
    keyBytes = base64ToBytes(encodedSecret);
  } catch {
    return false;
  }

  try {
    const key = await crypto.subtle.importKey(
      "raw", keyBytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
    );
    const signature = await crypto.subtle.sign(
      "HMAC", key, encoder.encode(id + "." + timestamp + "." + rawBody)
    );
    const expected = bytesToBase64(new Uint8Array(signature));
    return signatures.split(" ").some(item => {
      const parts = item.split(",");
      return parts[0] === "v1" && parts[1] && constantTimeEqual(expected, parts[1]);
    });
  } catch (error) {
    console.error(JSON.stringify({ event: "webhook_signature_error", message: error.message }));
    return false;
  }
}

function emailLayout(options) {
  const title = options.title || "TechNova";
  const message = options.message || "";
  let actionContent = "";

  if (options.code) {
    actionContent = '<div style="margin:25px auto;padding:18px;max-width:280px;background:#0b1020;border:1px solid #3478f6;border-radius:10px;color:#fff;font-size:28px;font-weight:bold;letter-spacing:7px;text-align:center">' +
      escapeHtml(options.code) + '</div>';
  } else if (options.link) {
    actionContent = '<a href="' + escapeHtml(options.link) + '" style="display:inline-block;margin:24px 0;padding:15px 28px;background:#3478f6;color:#fff;text-decoration:none;border-radius:9px;font-weight:bold">' +
      escapeHtml(options.buttonText || "Open TechNova") + '</a><p style="font-size:12px;color:#8998b2;word-break:break-all">' +
      escapeHtml(options.link) + '</p>';
  }

  const extra = options.details
    ? '<p style="color:#bdc8dc;line-height:1.7">' + escapeHtml(options.details) + '</p>'
    : "";

  return '<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    escapeHtml(title) + '</title></head><body style="margin:0;background:#0b1020;font-family:Arial,sans-serif;color:#f5f7ff;padding:35px 15px">' +
    '<div style="max-width:560px;margin:auto;background:#151d32;border:1px solid #283653;border-radius:16px;overflow:hidden">' +
    '<div style="padding:30px;text-align:center;background:#111a2d"><h1 style="margin:0;color:#65a8ff;font-size:29px">TechNova</h1><p style="color:#9eabc4;margin-bottom:0">Technology made simpler.</p></div>' +
    '<div style="padding:35px 30px;text-align:center"><h2 style="color:#fff">' + escapeHtml(title) + '</h2>' +
    '<p style="color:#bdc8dc;line-height:1.7">' + escapeHtml(message) + '</p>' + extra + actionContent +
    '<p style="font-size:13px;color:#8998b2;line-height:1.6">If you did not request this, you can safely ignore this email.</p></div>' +
    '<div style="padding:20px;text-align:center;border-top:1px solid #283653;color:#8290a8;font-size:12px">© ' +
    new Date().getFullYear() + ' TechNova</div></div></body></html>';
}

const LOYALTY_WELCOME_BREVO_TEMPLATE_ID = 7;

async function sendBrevoEmail(env, to, subject, html, templateName, templateId = null) {
  if (!to || !env.BREVO_API_KEY || (!templateId && !env.BREVO_SENDER_EMAIL)) {
    throw new Error("Email service configuration is incomplete");
  }

  const message = templateId
    ? { to: [{ email: to }], templateId }
    : {
        sender: { name: env.BREVO_SENDER_NAME || "TechNova", email: env.BREVO_SENDER_EMAIL },
        to: [{ email: to }],
        subject,
        htmlContent: html
      };

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "accept": "application/json",
      "content-type": "application/json",
      "api-key": env.BREVO_API_KEY
    },
    body: JSON.stringify(message)
  });

  const responseText = await response.text();
  let providerResult = {};
  try { providerResult = responseText ? JSON.parse(responseText) : {}; } catch { providerResult = {}; }

  if (!response.ok) {
    console.error(JSON.stringify({
      event: "email_delivery_failed",
      template: templateName,
      providerStatus: response.status,
      providerMessage: providerResult.message || "Brevo rejected the request"
    }));
    throw new Error("Email provider rejected the request (" + response.status + ")");
  }

  console.log(JSON.stringify({
    event: "email_accepted_by_brevo",
    template: templateName,
    messageId: providerResult.messageId || null
  }));
  return { messageId: providerResult.messageId || null };
}

function createVerificationUrl(tokenHash, type, redirectTo) {
  if (!tokenHash) throw new Error("Missing verification token");
  const url = new URL(SUPABASE_URL + "/auth/v1/verify");
  url.searchParams.set("token", tokenHash);
  url.searchParams.set("type", type);
  url.searchParams.set("redirect_to", redirectTo);
  return url.toString();
}

const AUTH_EMAILS = {
  signup: {
    title: "Confirm your TechNova account",
    message: "Thanks for joining TechNova. Confirm your email address to activate your account.",
    button: "Confirm email",
    verificationType: "signup"
  },
  recovery: {
    title: "Reset your password",
    message: "We received a request to reset your TechNova password.",
    button: "Reset password",
    verificationType: "recovery"
  },
  invite: {
    title: "You're invited to TechNova",
    message: "You've been invited to join TechNova. Confirm your invitation below.",
    button: "Accept invitation",
    verificationType: "invite"
  },
  magiclink: {
    title: "Sign in to TechNova",
    message: "Use the button below to securely sign in to your account.",
    button: "Sign in",
    verificationType: "magiclink"
  },
  email_change: {
    title: "Confirm your email change",
    message: "Confirm this change to your TechNova email address.",
    button: "Confirm email change",
    verificationType: "email_change"
  }
};

async function sendVerificationEmail(env, address, tokenHash, details, redirectTo) {
  if (!address || !tokenHash) throw new Error("Missing email address or verification token");
  const link = createVerificationUrl(tokenHash, details.verificationType, redirectTo);
  const html = emailLayout({
    title: details.title,
    message: details.message,
    buttonText: details.button,
    link
  });
  return sendBrevoEmail(env, address, details.title, html, details.verificationType);
}

async function handleAuthEmail(event, env) {
  const user = event.user;
  const emailData = event.email_data;
  if (!user || !emailData) throw new Error("Invalid Supabase email payload");

  const action = emailData.email_action_type;
  if (action === "reauthentication") {
    if (!user.email || !emailData.token) throw new Error("Missing reauthentication details");
    const html = emailLayout({
      title: "Verify your identity",
      message: "Use this one-time verification code to confirm your identity.",
      code: emailData.token
    });
    await sendBrevoEmail(env, user.email, "Your TechNova verification code", html, action);
    return;
  }

  const details = AUTH_EMAILS[action];
  if (!details) throw new Error("Unsupported email action: " + action);
  const redirectTo = getSafeRedirect(emailData.redirect_to);

  if (action === "email_change") {
    const currentEmail = user.email;
    const newEmail = user.new_email;
    const currentTokenHash = emailData.token_hash_new;
    const newTokenHash = emailData.token_hash;

    if (currentTokenHash && newTokenHash) {
      await sendVerificationEmail(env, currentEmail, currentTokenHash, details, redirectTo);
      await sendVerificationEmail(env, newEmail, newTokenHash, details, redirectTo);
      return;
    }
    if (newTokenHash && newEmail) {
      await sendVerificationEmail(env, newEmail, newTokenHash, details, redirectTo);
      return;
    }
    throw new Error("Missing email-change verification details");
  }

  await sendVerificationEmail(env, user.email, emailData.token_hash, details, redirectTo);
}

const SERVICE_TEMPLATES = {
  welcome: {
    subject: "Welcome to TechNova",
    title: "Welcome to TechNova",
    message: "Your TechNova account is ready. We're glad you're here."
  },
  loyalty_welcome: {
    subject: "Welcome to TechNova Loyalty",
    title: "You're in! Welcome to TechNova Loyalty",
    message: "Your loyalty membership is active. You've received 100 joining points. Sign in to TechNova to see your points, referral code and membership progress."
  },
  password_changed: {
    subject: "Your TechNova password was changed",
    title: "Password changed",
    message: "The password for your TechNova account was changed."
  },
  support_ticket_created: {
    subject: "We received your TechNova support ticket",
    title: "Support ticket received",
    message: "We've received your support request and our team will review it."
  },
  support_ticket_reply: {
    subject: "Your TechNova support ticket has a reply",
    title: "New support reply",
    message: "The TechNova support team has replied to your ticket."
  },
  support_ticket_status: {
    subject: "Your TechNova support ticket was updated",
    title: "Support ticket updated",
    message: "The status of your TechNova support ticket has changed."
  },
  security_alert: {
    subject: "Important TechNova security notification",
    title: "Security notification",
    message: "There is an important security update for your TechNova account."
  },
  project_update: {
    subject: "A TechNova project update",
    title: "Project update",
    message: "There is a new update about one of your TechNova projects."
  }
};

function validEmail(value) {
  return typeof value === "string" && value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function handleServiceSend(request, env) {
  if (!env.TECHNOVA_EMAIL_API_KEY) {
    return jsonResponse({ error: "Email service API is not configured" }, 503);
  }

  const authorization = request.headers.get("Authorization") || "";
  const suppliedKey = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!constantTimeEqual(suppliedKey, env.TECHNOVA_EMAIL_API_KEY)) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }

  const contentType = request.headers.get("Content-Type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse({ error: "Content-Type must be application/json" }, 415);
  }

  const raw = await request.text();
  if (raw.length > 24000) return jsonResponse({ error: "Request body is too large" }, 413);

  let payload;
  try { payload = JSON.parse(raw); } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const templateName = payload.template;
  const template = SERVICE_TEMPLATES[templateName];
  const to = payload.to;
  const name = typeof payload.name === "string" ? payload.name.slice(0, 100) : "";
  const detail = typeof payload.details === "string" ? payload.details.slice(0, 500) : "";

  if (!template) {
    return jsonResponse({
      error: "Unsupported template",
      availableTemplates: Object.keys(SERVICE_TEMPLATES)
    }, 400);
  }
  if (!validEmail(to)) return jsonResponse({ error: "A valid recipient email address is required" }, 400);

  const greeting = name ? "Hello " + name + ". " : "";
  const html = emailLayout({
    title: template.title,
    message: greeting + template.message,
    details: detail || undefined
  });

  const brevoTemplateId = templateName === "loyalty_welcome"
    ? LOYALTY_WELCOME_BREVO_TEMPLATE_ID
    : null;
  const result = await sendBrevoEmail(env, to, template.subject, html, templateName, brevoTemplateId);
  return jsonResponse({
    success: true,
    template: templateName,
    brevoTemplateId,
    messageId: result.messageId
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/health") {
      return jsonResponse({
        service: "technova-email",
        status: "ready",
        features: ["supabase-auth-emails", "reusable-email-templates", "brevo-delivery-logging"],
        serviceApiConfigured: Boolean(env.TECHNOVA_EMAIL_API_KEY)
      });
    }

    if (request.method === "POST" && url.pathname === "/send") {
      try {
        return await handleServiceSend(request, env);
      } catch (error) {
        console.error(JSON.stringify({ event: "service_email_error", message: error.message }));
        return jsonResponse({ error: "Email could not be sent" }, 502);
      }
    }

    if (request.method !== "POST" || url.pathname !== "/") {
      return jsonResponse({ error: "Not found" }, 404);
    }

    try {
      const rawBody = await request.text();
      const verified = await verifySupabaseRequest(request, rawBody, env.SUPABASE_HOOK_SECRET);
      if (!verified) return jsonResponse({ error: "Invalid webhook signature" }, 401);

      if (!env.BREVO_API_KEY || !env.BREVO_SENDER_EMAIL || !env.SUPABASE_HOOK_SECRET) {
        return jsonResponse({ error: "Email service configuration is incomplete" }, 503);
      }

      const event = JSON.parse(rawBody);
      await handleAuthEmail(event, env);
      return jsonResponse({ success: true }, 200);
    } catch (error) {
      console.error(JSON.stringify({ event: "supabase_auth_hook_error", message: error.message }));
      return jsonResponse({ error: "Email delivery failed" }, 502);
    }
  }
};