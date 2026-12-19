
import "dotenv/config";
import { sendEmail } from "../src/services/email.service.js";

const testEmail = async () => {
  try {
    const result = await sendEmail({
      to: "codewithjajati@gmail.com",
      subject: "Sripada Resorts - Test Email",
      html: `
        <h2>Welcome to Sripada Resorts!</h2>
        <p>Your Resend email integration is working successfully.</p>
      `,
    });

    console.log("Email sent successfully:", result);
  } catch (error) {
    console.error("Test email failed:", error.message);
  }
};

testEmail();
