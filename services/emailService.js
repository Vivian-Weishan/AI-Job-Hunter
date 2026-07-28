const nodemailer = require("nodemailer");
const email = require("../config/email");

async function sendEmail(subject, html) {

    const transporter = nodemailer.createTransport({

        service: "gmail",

        auth: {

            user: email.user,

            pass: email.pass

        }

    });

    const mailOptions = {

        from: email.user,

        to: email.user,

        subject,

        html

    };

    await transporter.sendMail(mailOptions);

    console.log("✅ Email sent successfully.");

}

module.exports = {

    sendEmail

};