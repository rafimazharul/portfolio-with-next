"use server";

import { Resend } from "resend";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getEmailConfig() {
  const apiKey = (process.env.RESEND_API_KEY ?? "").trim();
  const from = (process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev").trim();
  const to = (process.env.RESEND_TO_EMAIL ?? "mazharulrafi@gmail.com").trim();

  return { apiKey, from, to };
}

export async function sendEmail(formData: {
  name: string;
  email: string;
  number: string;
  subject: string;
  message: string;
}) {
  const { name, email, number, subject, message } = formData;

  try {
    const { apiKey, from, to } = getEmailConfig();

    if (!apiKey) {
      console.error("Email configuration error: RESEND_API_KEY is not set.");
      return {
        success: false,
        error: "Email service is not configured. Please add RESEND_API_KEY to your environment.",
      };
    }

    if (!from || !from.includes("@")) {
      console.error("Email configuration error: RESEND_FROM_EMAIL is invalid.");
      return {
        success: false,
        error: "Email sender is not configured. Set RESEND_FROM_EMAIL to a verified Resend email address.",
      };
    }

    if (!to || !to.includes("@")) {
      console.error("Email configuration error: RESEND_TO_EMAIL is invalid.");
      return {
        success: false,
        error: "Recipient email is not configured. Set RESEND_TO_EMAIL to a valid address.",
      };
    }

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      subject: `📩 ${subject} | Portfolio Contact`,
      replyTo: email,
      html: `
        <div style="background-color: #f4f4f5; padding: 40px 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e4e4e7; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
            <div style="background-color: #FF4C4C; padding: 40px 30px; text-align: center; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
              <h1 style="color: #ffffff; margin: 0; font-size: 26px; font-weight: 800; text-transform: uppercase; letter-spacing: 3px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">New Transmission</h1>
              <p style="color: #ffffff; margin: 12px 0 0; font-size: 12px; font-weight: 400; text-transform: uppercase; letter-spacing: 2px; opacity: 0.9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Received via Portfolio Website</p>
            </div>
            <div style="padding: 40px 30px; color: #09090b; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
              <div style="margin-bottom: 30px;">
                <label style="color: #FF4C4C; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; display: block; margin-bottom: 8px;">Sender Name</label>
                <p style="margin: 0; font-size: 20px; font-weight: 500; color: #18181b; letter-spacing: -0.5px;">${escapeHtml(name)}</p>
              </div>
              <div style="margin-bottom: 30px;">
                <label style="color: #FF4C4C; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; display: block; margin-bottom: 8px;">Email Address</label>
                <p style="margin: 0; font-size: 16px; font-weight: 400; color: #52525b;">${escapeHtml(email)}</p>
              </div>
              <div style="margin-bottom: 30px;">
                <label style="color: #FF4C4C; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; display: block; margin-bottom: 8px;">Mobile Number</label>
                <p style="margin: 0; font-size: 16px; font-weight: 400; color: #52525b;">${escapeHtml(number)}</p>
              </div>
              <div style="margin-bottom: 40px; background-color: #f8fafc; padding: 25px; border-radius: 8px; border-left: 5px solid #FF4C4C;">
                <label style="color: #FF4C4C; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; display: block; margin-bottom: 12px;">Message Body</label>
                <p style="margin: 0; font-size: 16px; line-height: 1.8; color: #334155; font-weight: 400;">${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
              </div>
              <div style="text-align: center; margin-top: 40px;">
                <a href="mailto:${escapeHtml(email)}" style="background-color: #FF4C4C; color: #ffffff; padding: 16px 32px; border-radius: 6px; text-decoration: none; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 2px; display: inline-block; box-shadow: 0 4px 10px rgba(255,76,76,0.2);">Reply to Sender</a>
              </div>
            </div>
            <div style="background-color: #f8fafc; padding: 25px; text-align: center; border-top: 1px solid #e2e8f0;">
              <p style="margin: 0; font-size: 10px; color: #94a3b8; text-transform: uppercase; letter-spacing: 3px; font-weight: 500;">&copy; ${new Date().getFullYear()} Rafi Portfolio</p>
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Email Error:", error);
      return { success: false, error: error.message ?? "Email delivery failed. Please try again later." };
    }

    return { success: true, data };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    console.error("Server Action Error:", err);
    return { success: false, error: err.message ?? "An unexpected error occurred while sending the email." };
  }
}
