const nodemailer = require("nodemailer");
const config = require("../config/config.config");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        type: "OAuth2",
        user: config.google_user,
        clientId: config.google_client_id,
        clientSecret: config.google_client_secret,
        refreshToken: config.google_refresh_token
    }
});

async function testEmail() {
    try {
        await transporter.verify();
        console.log("Email connection successful!");
    } catch (error) {
        console.log("Email connection failed:", error);
    }
}

testEmail();

const sendRegistrationEmail = async (to, subject, html, text) => {
    try {
        const info = await transporter.sendMail({
            from: config.google_user,
            to: to,
            text: text,
            html: html,
            subject: subject
        });

        console.log("Email sent successfully:", info.messageId);
    } catch (error) {
        console.log("Email sending failed:", error);
    }
};

// Transaction Success Email
const sendTransactionEmail = async (userEmail, name, amount, toAccount) => {
    try {
        const mailOptions = {
            from: config.email,
            to: userEmail,
            subject: 'Transaction Successful - Bank Management System',
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px;">
                    <h2 style="color: #16a34a;">Transaction Successful!</h2>
                    <p>Hello <b>${name}</b>,</p>
                    <p>Your transaction has been completed successfully.</p>

                    <h3>Transaction Details:</h3>
                    <p><b>Amount:</b> ₹${amount}</p>
                    <p><b>Transferred To Account:</b> ${toAccount}</p>

                    <p>Thank you for banking with us.</p>
                    <p>Regards,<br>Bank Management System</p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log('Transaction success email sent.');

    } catch (error) {
        console.log('Error sending transaction success email:', error);
    }
};

// Transaction Failure Email
const sendTransactionFailureEmail = async (userEmail, name, amount, toAccount) => {
    try {
        const mailOptions = {
            from: config.email,
            to: userEmail,
            subject: 'Transaction Failed - Bank Management System',
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px;">
                    <h2 style="color: #dc2626;">Transaction Failed!</h2>
                    <p>Hello <b>${name}</b>,</p>
                    <p>Unfortunately, your transaction could not be completed.</p>

                    <h3>Transaction Details:</h3>
                    <p><b>Amount:</b> ₹${amount}</p>
                    <p><b>Recipient Account:</b> ${toAccount}</p>

                    <p>If any amount was debited, please contact our support team.</p>
                    <p>Regards,<br>Bank Management System</p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log('Transaction failure email sent.');

    } catch (error) {
        console.log('Error sending transaction failure email:', error);
    }
};

module.exports = { sendRegistrationEmail, sendTransactionEmail, sendTransactionFailureEmail };