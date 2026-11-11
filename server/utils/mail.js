const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();

// create a transporter object using SMTP transport
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { 
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// check SMTP connection
transporter.verify((error, success) => {
    if (error) {
        console.log('SMTP ERROR:', error);
    } else {
        console.log('SMTP Server is ready');
    }
});

// function to send booking confirmation email
const sendBookingEmail = async (userEmail, userName, eventTitle) => {
    try{
        // define the email options
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: `Event Booking Confirmation - ${eventTitle}`,
            html: `
            <p>Dear ${userName},</p>
            <p>Thank you for booking the event "${eventTitle}". We are excited to have you join us!</p>
            <p>Event Details:</p>
            <ul>
                <li>Event Title: ${eventTitle}</li>
            </ul>
            <p>We look forward to seeing you at the event!</p>
            <p>Best regards,</p>
            <p>The Eventora Team</p>`
        };
        await transporter.sendMail(mailOptions);
        console.log(`Booking confirmation email sent to ${userEmail} for event: ${eventTitle}`);
    } 
    catch (error) {
        console.error(`Error sending booking confirmation email to ${userEmail} for event: ${eventTitle}`, error);
        throw new Error('Failed to send booking confirmation email');
    }
};

// function to send OTP email
exports.sendOTPEmail = async (email, otp, type) => {
    try{
        // define the email options based on the type of OTP
        const title = type === 'account_verification' ? 'Account Verification' : 'Event Booking';
        const subject = type === 'account_verification' ? 'Please use the following OTP to verify your new EVENTORA account' : 'Please use the following OTP to confirm your event booking';



        const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: title,
        html:`<body style="margin:0; padding:0; background-color:#f4f4f7; font-family:Arial,sans-serif;">

    <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 15px;">
      <tr>
        <td align="center">

          <table width="100%" cellpadding="0" cellspacing="0"
            style="max-width:550px; background:#ffffff; border-radius:12px; overflow:hidden;">

            <tr>
              <td align="center" style="background:#111827; padding:30px;">
                <h1 style="color:#ffffff; margin:0; font-size:28px;">
                  Eventora
                </h1>
                <p style="color:#d1d5db; margin:8px 0 0;">
                  Make Every Event Memorable
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding:40px 30px; text-align:center;">

                <h2 style="color:#111827; margin-top:0;">
                  ${type === "register" ? "Verify Your Email" : "Reset Your Password"}
                </h2>

                <p style="color:#6b7280; font-size:15px; line-height:1.6;">
                  ${type === "register"
                    ? "Thank you for joining Eventora! Use the verification code below to complete your registration."
                    : "We received a request to reset your password. Use the code below to continue."}
                </p>

                <div style="background:#f3f4f6; border:1px dashed #9ca3af;
                  border-radius:10px; padding:20px; margin:30px 0;">

                  <p style="color:#6b7280; font-size:13px; margin:0 0 10px;">
                    YOUR OTP CODE
                  </p>

                  <h1 style="color:#111827; letter-spacing:10px;
                    font-size:32px; margin:0;">
                    ${otp}
                  </h1>

                </div>

                <p style="color:#ef4444; font-size:14px; font-weight:bold;">
                  This code will expire in 5 minutes.
                </p>

                <p style="color:#6b7280; font-size:14px; line-height:1.6;">
                  If you did not request this code, please ignore this email.
                  Never share your OTP with anyone.
                </p>

              </td>
            </tr>

            <tr>
              <td align="center" style="background:#f9fafb; padding:22px;">
                <p style="color:#9ca3af; font-size:12px; margin:0;">
                  © ${new Date().getFullYear()} Eventora. All rights reserved.
                </p>
                <p style="color:#9ca3af; font-size:12px; margin:8px 0 0;">
                  This is an automated email. Please do not reply.
                </p>
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </body>`
    };
     await transporter.sendMail(mailOptions)
     console.log(`OTP email sent to ${email} for ${type}: ${otp}`);


    } catch (error) {
    console.error('OTP EMAIL ERROR:', error);
    throw error;
}
    
}

// Function to send booking cancellation email
const sendCancellationEmail = async (userEmail, userName, eventTitle, refundStatus) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: `Booking Cancelled - ${eventTitle}`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 25px; background: #f4f4f7;">
                    <div style="max-width: 550px; margin: auto; background: white; border-radius: 12px; overflow: hidden;">

                        <div style="background: #111827; padding: 25px; text-align: center;">
                            <h1 style="color: white; margin: 0;">Eventora</h1>
                            <p style="color: #d1d5db;">Make Every Event Memorable</p>
                        </div>

                        <div style="padding: 30px;">
                            <h2 style="color: #dc2626;">Booking Cancelled</h2>

                            <p>Dear ${userName},</p>

                            <p>Your booking has been successfully cancelled.</p>

                            <p><strong>Event:</strong> ${eventTitle}</p>
                            <p><strong>Booking Status:</strong> Cancelled</p>
                            <p><strong>Payment Status:</strong> ${refundStatus}</p>

                            <p>Thank you for choosing Eventora. We hope to see you at another event!</p>

                            <p>Best regards,<br>The Eventora Team</p>
                        </div>
                    </div>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);

        console.log(`Cancellation email sent to ${userEmail}`);
    } catch (error) {
        console.error('Cancellation email error:', error);
        throw error;
    }
};

// Function to send booking rejection email
const sendRejectionEmail = async (
    userEmail,
    userName,
    eventTitle,
    rejectionReason
) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: `Booking Rejected - ${eventTitle}`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 25px; background: #f4f4f7;">
                    <div style="max-width: 550px; margin: auto; background: white; border-radius: 12px; overflow: hidden;">

                        <div style="background: #111827; padding: 25px; text-align: center;">
                            <h1 style="color: white; margin: 0;">Eventora</h1>
                            <p style="color: #d1d5db;">Make Every Event Memorable</p>
                        </div>

                        <div style="padding: 30px;">
                            <h2 style="color: #dc2626;">Booking Rejected</h2>

                            <p>Dear ${userName},</p>

                            <p>Unfortunately, your booking has been rejected by our administration.</p>

                            <p><strong>Event:</strong> ${eventTitle}</p>
                            <p><strong>Booking Status:</strong> Rejected</p>
                            <p><strong>Payment Status:</strong> Refunded (Demo)</p>

                            <div style="background: #fef2f2; padding: 15px; border-radius: 8px;">
                                <strong>Rejection Reason:</strong>
                                <p>${rejectionReason}</p>
                            </div>

                            <p>We apologize for the inconvenience. Thank you for choosing Eventora.</p>

                            <p>Best regards,<br>The Eventora Team</p>
                        </div>
                    </div>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);

        console.log(`Rejection email sent to ${userEmail}`);
    } catch (error) {
        console.error('Rejection email error:', error);
        throw error;
    }
};

exports.sendRejectionEmail = sendRejectionEmail;
exports.sendCancellationEmail = sendCancellationEmail;
exports.sendBookingEmail = sendBookingEmail;