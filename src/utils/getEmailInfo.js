const html = (user) => {
   return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome</title>
</head>

<body style="margin:0; padding:0; background-color:#f4f6fb; font-family:Arial, Helvetica, sans-serif;">

    <table width="100%" cellpadding="0" cellspacing="0" border="0"
           style="background-color:#f4f6fb; padding:40px 15px;">
        <tr>
            <td align="center">

                <table width="100%" cellpadding="0" cellspacing="0" border="0"
                       style="max-width:550px; background:#ffffff; border-radius:12px; overflow:hidden;">

                    <tr>
                        <td align="center" style="background-color:#2563eb; padding:35px 20px;">
                            <h1 style="color:#ffffff; margin:0; font-size:28px;">
                                Welcome Aboard!
                            </h1>
                            <p style="color:#dbeafe; font-size:14px;">
                                We're happy to have you with us.
                            </p>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:35px 30px;">

                            <h2 style="color:#1f2937;">
                                Hello ${user.name}!
                            </h2>

                            <p style="color:#4b5563; font-size:15px; line-height:25px;">
                                Congratulations! 🎉
                                Your account has been successfully created.
                                We're excited to welcome you to My Application.
                            </p>

                            <table width="100%" cellpadding="0" cellspacing="0"
                                   style="background:#ecfdf5; border-radius:8px; margin:25px 0;">
                                <tr>
                                    <td style="padding:20px; text-align:center;">
                                        <h2 style="color:#059669; font-size:20px;">
                                            ✓ Account Created Successfully
                                        </h2>
                                        <p style="color:#047857;">
                                            Your account is ready to use!
                                        </p>
                                    </td>
                                </tr>
                            </table>

                            <p style="color:#4b5563; font-size:15px; line-height:25px;">
                                You can now log in to your account and explore
                                all the features and services available to you.
                            </p>

                            

                            <p style="color:#6b7280; font-size:14px;">
                                Thank you for joining us. We look forward
                                to being part of your journey!
                            </p>

                            <p style="color:#374151; font-size:14px;">
                                Best Regards,<br>
                                <strong>My Application Team</strong>
                            </p>

                        </td>
                    </tr>

                    <tr>
                        <td align="center" style="background:#f9fafb; padding:22px;">
                            <p style="color:#9ca3af; font-size:12px;">
                                This is an automated email. Please do not reply.
                            </p>
                            <p style="color:#9ca3af; font-size:12px;">
                                &copy; 2026 My Application. All rights reserved.
                            </p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>

</body>
</html>
`};

const text = (user) => {
  return  `
Hello ${user.name},

Congratulations! Your account has been successfully created.

You can now log in and explore our application.

Thank you for joining us!

Best Regards,
My Application Team
`};

const subject = 'Welcome to Transaction System Application! 🎉';

module.exports = { text, html, subject };