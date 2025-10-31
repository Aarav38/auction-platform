import dotenv from "dotenv";
dotenv.config({ path: "./config/config.env" }); // ✅ load from correct path

import { sendEmail } from "./utils/sendEmail.js";

sendEmail({
  email: "aaravmansuriya2511@gmail.com",
  subject: "Standalone Test Email",
  message: "Testing email from Node.js directly.",
})
  .then(() => console.log("Email sent!"))
  .catch((err) => console.error("Error:", err));
