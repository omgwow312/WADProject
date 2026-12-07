const nodemailer = require("nodemailer");
require("dotenv").config();

// Create transporter
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

// Function to send email
async function sendEmail(to, subject, message) {
    try {
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: to,
            subject: subject,
            text: message
        });

        console.log("Email sent:", info.messageId);
        return true;

    } catch (error) {
        console.log("Error sending email:", error);
        return false;
    }
}

module.exports = sendEmail;