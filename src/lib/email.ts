import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransporter({
  service: process.env.EMAIL_SERVICE,
  auth: {
    user: process.env.EMAIL_USERNAME,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const sendEmail = async (to: string, subject: string, html: string) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    };

    const result = await transporter.sendMail(mailOptions);
    return result;
  } catch (error) {
    console.error('Email send error:', error);
    throw new Error('Failed to send email');
  }
};

export const sendOrderConfirmation = async (email: string, orderData: any) => {
  const subject = `Order Confirmation - ${orderData.orderNumber}`;
  const html = `
    <h2>Order Confirmation</h2>
    <p>Dear ${orderData.shippingAddress.name},</p>
    <p>Thank you for your order! Your order number is: <strong>${orderData.orderNumber}</strong></p>

    <h3>Order Details:</h3>
    <ul>
      ${orderData.items.map((item: any) => `
        <li>${item.name} (${item.size}, ${item.color}) - Qty: ${item.quantity} - $${item.price}</li>
      `).join('')}
    </ul>

    <p><strong>Total: $${orderData.total}</strong></p>

    <h3>Shipping Address:</h3>
    <p>
      ${orderData.shippingAddress.name}<br>
      ${orderData.shippingAddress.street}<br>
      ${orderData.shippingAddress.city}, ${orderData.shippingAddress.state} ${orderData.shippingAddress.zipCode}<br>
      ${orderData.shippingAddress.country}
    </p>

    <p>We'll send you updates about your order status.</p>
  `;

  return sendEmail(email, subject, html);
};

export const sendAdminOTP = async (otp: string) => {
  const subject = 'Admin Login OTP';
  const html = `
    <h2>Admin Login OTP</h2>
    <p>Your OTP for admin login is: <strong>${otp}</strong></p>
    <p>This OTP will expire in 10 minutes.</p>
  `;

  return sendEmail(process.env.ADMIN_OTP_EMAIL!, subject, html);
};