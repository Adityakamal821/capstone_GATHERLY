import nodemailer from 'nodemailer';
export async function sendBookingEmail(user, event, booking) {
  const configured = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS;
  const message = { from: process.env.EMAIL_FROM || 'EventX <no-reply@example.com>', to: user.email, subject: `Your EventX ticket: ${event.title}`, text: `Hi ${user.name},\nYour booking ${booking.bookingCode} is confirmed for ${event.title}. Quantity: ${booking.quantity}. Total: INR ${booking.totalAmount}. Show your booking QR at entry.` };
  if (!configured) { console.log('[email:development-only]', message); return; }
  const transporter = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: String(process.env.SMTP_SECURE) === 'true', auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
  await transporter.sendMail(message);
}
