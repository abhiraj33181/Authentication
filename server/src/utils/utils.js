export function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export function getOtpHtml(otp, name) {
    const currentYear = new Date().getFullYear();

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OTP Verification - HelpHive India</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f3f4f6; -webkit-font-smoothing: antialiased;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f3f4f6; padding: 40px 20px; width: 100%;">
        <tr>
            <td align="center">
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,0.08);">
                    
                    <tr>
                        <td align="center" style="background-color: #1e3a8a; padding: 35px 20px;">
                            <img src="https://via.placeholder.com/150x50/1e3a8a/ffffff?text=HelpHive+Logo" alt="HelpHive India Logo" style="display: block; max-width: 150px; height: auto; border: 0; margin-bottom: 15px;">
                            <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600; letter-spacing: 0.5px;">HelpHive India</h1>
                        </td>
                    </tr>
                    
                    <tr>
                        <td style="padding: 40px 35px;">
                            <h2 style="color: #111827; margin: 0 0 15px 0; font-size: 22px; font-weight: 600;">Verify Your Identity</h2>
                            <p style="color: #4b5563; font-size: 16px; line-height: 1.6; margin: 0 0 25px 0;">
                                Hello <strong>${name}</strong>,<br><br>
                                Welcome to HelpHive! To securely complete your request and access our local services, please use the One-Time Password (OTP) below.
                            </p>
                            
                            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td align="center" style="background-color: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 25px 20px; margin-bottom: 25px; display: block;">
                                        <span style="display: block; font-size: 12px; font-weight: 600; color: #3b82f6; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 10px;">Your Verification Code</span>
                                        <span style="display: block; font-size: 42px; font-weight: 700; color: #1e3a8a; letter-spacing: 10px; margin: 0;">${otp}</span>
                                    </td>
                                </tr>
                            </table>
                            
                            <p style="color: #111827; font-size: 15px; font-weight: 600; margin: 25px 0 10px 0;">
                                Security Guidelines:
                            </p>
                            <ul style="color: #6b7280; font-size: 14px; line-height: 1.6; padding-left: 20px; margin: 0;">
                                <li style="margin-bottom: 8px;">This code expires in <strong>10 minutes</strong>.</li>
                                <li style="margin-bottom: 8px;"><strong>Never share this OTP</strong> with anyone, including HelpHive service providers.</li>
                                <li>If you didn't request this, please secure your account immediately.</li>
                            </ul>
                        </td>
                    </tr>
                    
                    <tr>
                        <td align="center" style="background-color: #f9fafb; padding: 25px 35px; border-top: 1px solid #e5e7eb;">
                            <p style="color: #9ca3af; font-size: 13px; line-height: 1.5; margin: 0 0 10px 0;">
                                Need help? <a href="#" style="color: #3b82f6; text-decoration: none; font-weight: 500;">Contact Support</a>
                            </p>
                            <p style="color: #9ca3af; font-size: 12px; line-height: 1.5; margin: 0;">
                                &copy; ${currentYear} HelpHive India. All rights reserved.<br>
                                Patna, Bihar, India
                            </p>
                        </td>
                    </tr>
                    
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;
}