
import { Resend } from "resend";

export const sendEmail = async ({ to, subject, html }) => {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();

  if (!apiKey) {
    throw new Error("RESEND_API_KEY is missing in server environment.");
  }

  if (!fromEmail) {
    throw new Error("RESEND_FROM_EMAIL is missing in server environment.");
  }

  try {
    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to,
      subject,
      html,
    });

    if (error) {
      console.error("Resend email error:", error.message);
      throw new Error(error.message);
    }

    return data;
  } catch (error) {
    console.error("Email sending failed:", error.message);
    throw error;
  }
};
