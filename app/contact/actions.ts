
"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { createInquiry } from "@/lib/prisma/inquiries";
import { createInquiryWhatsAppUrl } from "@/lib/whatsapp";

const contactSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name.").max(150),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .max(255)
      .or(z.literal(""))
      .optional(),
    phone: z.string().trim().max(30).optional(),
    subject: z.string().trim().max(200).optional(),
    message: z
      .string()
      .trim()
      .min(10, "Message must contain at least 10 characters."),
  })
  .refine((data) => Boolean(data.email || data.phone), {
    message: "Please provide an email address or phone number.",
    path: ["email"],
  });

export type ContactFormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
  whatsappUrl?: string | null;
};

export async function submitContactInquiry(
  _previousState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const rawData = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const validation = contactSchema.safeParse(rawData);

  if (!validation.success) {
    return {
      success: false,
      message: "Please check the form and correct the errors.",
      errors: validation.error.flatten().fieldErrors as Record<
        string,
        string[]
      >,
    };
  }

  try {
    const data = validation.data;

    // Save inquiry to the database first.
    await createInquiry({
      name: data.name,
      email: data.email || null,
      phone: data.phone || null,
      subject: data.subject || null,
      message: data.message,
      inquiryType: "CONTACT",
      sourcePage: "/contact",
    });

    revalidatePath("/admin/dashboard/inquiries");

    // Prepare WhatsApp message.
    const whatsappUrl = createInquiryWhatsAppUrl({
      name: data.name,
      email: data.email || null,
      phone: data.phone || null,
      subject: data.subject || null,
      message: data.message,
    });

    return {
      success: true,
      message: "Your message has been saved successfully!",
      whatsappUrl,
    };
  } catch (error) {
    console.error("Contact inquiry submission failed:", error);

    return {
      success: false,
      message: "Unable to send your message. Please try again.",
    };
  }
}
