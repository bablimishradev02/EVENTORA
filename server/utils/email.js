require('dotenv').config();

const sendEmail = async (to, subject, html) => {
    try {
        const response = await fetch(
            'https://api.brevo.com/v3/smtp/email',
            {
                method: 'POST',
                headers: {
                    'api-key': process.env.BREVO_API_KEY,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    sender: {
                        name: 'Eventora',
                        email: 'bablimishra.dev02@gmail.com'
                    },
                    to: [{ email: to }],
                    subject,
                    htmlContent: html
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || JSON.stringify(data)
            );
        }

        console.log('Email sent successfully:', data.messageId);
        return data;

    } catch (error) {
        console.error('Brevo email error:', error.message);
        throw error;
    }
};

const sendBookingEmail = async (userEmail, userName, eventTitle) => {
    const subject = `Booking Confirmed: ${eventTitle}`;

    const html = `
        <h2>Hi ${userName}!</h2>
        <p>Your booking for <strong>${eventTitle}</strong>
        is successfully confirmed.</p>
        <p>Thank you for choosing Eventora.</p>
    `;

    await sendEmail(userEmail, subject, html);
};

const sendOTPEmail = async (userEmail, otp, type) => {
    const title = type === 'account_verification'
        ? 'Verify your Eventora Account'
        : 'Eventora Booking Verification';

    const msg = type === 'account_verification'
        ? 'Please use the following OTP to verify your new Eventora account.'
        : 'Please use the following OTP to verify and confirm your event booking.';

    const html = `
        <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
            <h2>${title}</h2>
            <p>${msg}</p>
            <div style="margin: 20px auto; padding: 15px; font-size: 24px; font-weight: bold; background: #f4f4f4; letter-spacing: 5px;">
                ${otp}
            </div>
            <p style="color: #999; font-size: 12px;">
                This code expires in 5 minutes.
            </p>
        </div>
    `;

    await sendEmail(userEmail, title, html);
};

module.exports = { sendBookingEmail, sendOTPEmail };