// backend/controllers/contactController.js
import { sendEmail } from "../utils/sendEmail.js";

export const contact = async (req, res, next) => {
  const { name, email, subject, message } = req.body; // ✅ include subject

  if (!name || !email || !subject || !message) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });
  }

  try {
    await sendEmail({
      email: "aaravmansuriya44@gmail.com",
      subject: subject, // ✅ comes from req.body
      message: `From: ${name} <${email}>\n\n${message}`,
    });

    res.status(200).json({
      success: true,
      message: "Your message has been sent successfully.",
    });
  } catch (err) {
    console.error("Error in contact controller:", err);
    res.status(500).json({ success: false, message: "Failed to send email" });
  }
};
