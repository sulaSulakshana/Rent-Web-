type WhatsAppInquiry = {
  name: string;
  email?: string | null;
  phone?: string | null;
  subject?: string | null;
  message: string;
};

export function createInquiryWhatsAppUrl(
  inquiry: WhatsAppInquiry
): string | null {
  const adminNumber = process.env.ADMIN_WHATSAPP_NUMBER;

  // Admin WhatsApp number is not configured yet.
  if (!adminNumber) {
    return null;
  }

  const message = [
    "*Rent.lk - New Customer Inquiry*",
    "",
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email || "Not provided"}`,
    `Phone: ${inquiry.phone || "Not provided"}`,
    `Subject: ${inquiry.subject || "Not provided"}`,
    "",
    "*Customer Message:*",
    inquiry.message,
  ].join("\n");

  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${adminNumber}?text=${encodedMessage}`;
}