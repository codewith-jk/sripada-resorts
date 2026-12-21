
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});

// Import app only after dotenv has loaded
const { default: app } = await import("./app.js");
const { default: connectDB } = await import("./config/db.js");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    console.log(
      "Razorpay Key ID loaded:",
      Boolean(process.env.RAZORPAY_KEY_ID?.trim())
    );

    console.log(
      "Razorpay Secret loaded:",
      Boolean(process.env.RAZORPAY_KEY_SECRET?.trim())
    );

    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
