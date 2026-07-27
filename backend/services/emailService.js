const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
      port: process.env.SMTP_PORT || 2525,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const message = {
      from: `${process.env.FROM_NAME || 'Smart City Portal'} <${process.env.FROM_EMAIL || 'noreply@smartcity.gov.in'}>`,
      to: options.email,
      subject: options.subject,
      text: options.message,
      html: options.html || `<p>${options.message}</p>`,
    };

    await transporter.sendMail(message);
    console.log(`[Email Sent] To: ${options.email} | Subject: ${options.subject}`);
  } else {
    console.log(`[Email Simulated] To: ${options.email} | Subject: ${options.subject}\nContent: ${options.message}`);
  }
};

module.exports = sendEmail;
