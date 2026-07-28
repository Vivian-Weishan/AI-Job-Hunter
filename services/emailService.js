const nodemailer = require("nodemailer");

async function sendEmail(subject, html) {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject,
        html
    });

    console.log("✅ Email sent successfully.");
}

module.exports = {
    sendEmail
};