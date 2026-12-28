/**
 * Professional, Responsive HTML Email Template for Fit Health Verification
 * Features:
 * - 100% Inline CSS compatible with all email clients (Gmail, Outlook, Apple Mail, Yahoo)
 * - Fit Health branding & color scheme (#10b981 emerald, #0b0f19 dark canvas)
 * - Dynamic 6-digit OTP or Membership Verification Code insertion
 * - Role-specific badges (Gym Member / Gym Admin)
 * - Security warnings, expiration info, and readable plain-text fallback
 */

const getOtpEmailTemplate = ({
  email,
  otp,
  purpose = 'registration',
  role = 'member',
  gymName = '',
  planName = '',
  applicantName = '',
  durationDays = 30
}) => {
  const isRoleAdmin = (role || '').toLowerCase().trim() === 'admin';
  const isGymMembership = purpose === 'gym_membership';
  const roleLabel = isRoleAdmin ? 'Gym Administrator' : isGymMembership ? 'Gym Membership Pass' : 'Gym Member';
  const accentColor = isRoleAdmin ? '#f59e0b' : '#10b981';
  const badgeBg = isRoleAdmin ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)';
  const badgeBorder = isRoleAdmin ? '#f59e0b' : '#10b981';

  const purposeSubjects = {
    registration: isRoleAdmin
      ? 'Fit Health — Admin Registration Verification Code'
      : 'Fit Health — Your Email Verification Code',
    login: isRoleAdmin
      ? 'Fit Health — Admin Portal Security Login Code'
      : 'Fit Health — Your Login Verification Code',
    password_reset: isRoleAdmin
      ? 'Fit Health — Admin Password Recovery Code'
      : 'Fit Health — Password Reset Verification Code',
    gym_membership: `Fit Health — Your Gym Membership Verification Code (${otp})`
  };

  const isReset = purpose === 'password_reset';
  const isLogin = purpose === 'login';

  let headingTitle = 'Email Verification';
  let introHtml = `Hello,<br />Welcome to <strong>Fit Health</strong>! Use the verification code below to verify your email address (<strong>${email}</strong>) and activate your account.`;
  let expiryLine = '⏱️ <strong>This code expires in 10 minutes.</strong>';
  let ignoreHtml = 'If you did not request this verification, you can safely ignore this email. No changes will be made to your account.';

  if (isReset) {
    headingTitle = isRoleAdmin ? 'Admin Password Recovery' : 'Password Reset Verification';
    introHtml = `Hello,<br />We received a request to reset your <strong>Fit Health</strong> account password (<strong>${email}</strong>). Your 6-digit password recovery code is:`;
    ignoreHtml = 'If you did not request a password reset, please ignore this email and do not share the code with anyone.';
  } else if (isLogin) {
    headingTitle = isRoleAdmin ? 'Admin Security Login Code' : 'Email Login Verification';
    introHtml = `Hello,<br />Use the 6-digit one-time verification code below to sign in to your <strong>Fit Health</strong> account (<strong>${email}</strong>):`;
    ignoreHtml = 'If you did not attempt to sign in, please secure your account immediately and do not share this code.';
  } else if (isGymMembership) {
    headingTitle = 'Gym Membership Verification Code';
    introHtml = `Hello <strong>${applicantName || 'Athlete'}</strong>,<br />Your gym membership enrollment for <strong>${gymName || 'Fit Health Partner Gym'}</strong> (${planName || 'Membership Plan'}${durationDays ? ` • ${durationDays} days` : ''}) has been submitted for <strong>${email}</strong>. Present this verification code to your gym administrator:`;
    expiryLine = '⏱️ <strong>Present this verification code at your gym reception within 14 days.</strong>';
    ignoreHtml = 'If you did not submit a gym membership enrollment with this email address, you can safely ignore this message.';
  }

  const subject = purposeSubjects[purpose] || 'Your Fit Health Verification Code';

  const html = `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${subject}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0b0f19; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #0b0f19; padding: 30px 15px;">
    <tr>
      <td align="center">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 540px; background-color: #121927; border: 1px solid #1e293b; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);">
          <tr>
            <td height="4" style="background-color: ${accentColor}; font-size: 0; line-height: 0;">&nbsp;</td>
          </tr>

          <tr>
            <td style="padding: 32px 32px 16px 32px; text-align: center;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center">
                    <span style="font-size: 24px; font-weight: 900; color: #ffffff; letter-spacing: -0.5px;">
                      <span style="color: ${accentColor};">⚡</span> FIT HEALTH
                    </span>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding-top: 10px;">
                    <span style="display: inline-block; padding: 4px 12px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; color: ${accentColor}; background-color: ${badgeBg}; border: 1px solid ${badgeBorder}; border-radius: 20px;">
                      ${roleLabel} Verification
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding: 12px 32px 28px 32px;">
              <h1 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 800; color: #ffffff; text-align: center; line-height: 1.3;">
                ${headingTitle}
              </h1>
              <p style="margin: 0 0 20px 0; font-size: 14px; line-height: 1.6; color: #94a3b8; text-align: center;">
                ${introHtml}
              </p>

              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin: 24px 0;">
                <tr>
                  <td align="center">
                    <table border="0" cellpadding="0" cellspacing="0" style="background-color: #0b0f19; border: 2px dashed ${accentColor}; border-radius: 12px; padding: 18px 24px;">
                      <tr>
                        <td align="center">
                          <span style="font-size: ${isGymMembership ? '28px' : '36px'}; font-weight: 900; letter-spacing: ${isGymMembership ? '3px' : '8px'}; color: ${accentColor}; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Courier New', monospace; text-align: center; display: block;">
                            ${otp}
                          </span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #0d1424; border: 1px solid #1e293b; border-radius: 10px; padding: 14px 18px; margin-bottom: 22px;">
                <tr>
                  <td>
                    <p style="margin: 0; font-size: 13px; color: #cbd5e1; line-height: 1.5;">
                      ${expiryLine}<br />
                      🔒 <strong>For your security, do not share this code with anyone other than your authorized recipient.</strong>
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin: 0 0 24px 0; font-size: 12px; line-height: 1.5; color: #64748b; text-align: center;">
                ${ignoreHtml}
              </p>

              <p style="margin: 0; font-size: 13px; color: #94a3b8; text-align: center;">
                Regards,<br />
                <strong style="color: #ffffff;">Fit Health Security Team</strong>
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding: 20px 32px; background-color: #0b0f19; border-top: 1px solid #1e293b; text-align: center;">
              <p style="margin: 0; font-size: 11px; color: #64748b; line-height: 1.5;">
                Fit Health — Gym Fitness, Biometrics &amp; Facility Administration Platform.<br />
                This is an automated system email. Please do not reply directly to this message.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  const text = `
${subject}
==================================================

Hello${applicantName ? ` ${applicantName}` : ''},

Verification code for ${email}:

${otp}

${isGymMembership
    ? `Gym: ${gymName || 'Fit Health Partner Gym'} | Plan: ${planName || 'Membership'} (${durationDays || 30} days). Valid for 14 days.`
    : 'This code expires in 10 minutes. For your security, do not share this code with anyone.'}

Regards,
Fit Health Security Team
  `.trim();

  return { subject, html, text };
};

module.exports = { getOtpEmailTemplate };
