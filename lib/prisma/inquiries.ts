
import { prisma } from "@/lib/prisma/client";
import type {
  InquiryStatus,
  InquiryType,
} from "@/generated/prisma/client";

// ==========================================
// TYPES
// ==========================================

export type CreateInquiryInput = {
  name: string;
  email?: string | null;
  phone?: string | null;
  subject?: string | null;
  message: string;
  inquiryType?: InquiryType;
  serviceName?: string | null;
  sourcePage?: string | null;
};

export type UpdateInquiryInput = {
  name?: string;
  email?: string | null;
  phone?: string | null;
  subject?: string | null;
  message?: string;
  inquiryType?: InquiryType;
  status?: InquiryStatus;
  serviceName?: string | null;
  sourcePage?: string | null;
  adminNotes?: string | null;
};

// ==========================================
// GET ALL INQUIRIES
// ==========================================

export async function getAllInquiries() {
  try {
    return await prisma.inquiry.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  } catch (error) {
    console.error("Failed to fetch inquiries:", error);
    throw new Error("Unable to load customer inquiries.");
  }
}

// ==========================================
// GET INQUIRY BY ID
// ==========================================

export async function getInquiryById(id: string) {
  return prisma.inquiry.findUnique({
    where: { id },
  });
}

// ==========================================
// GET INQUIRIES BY STATUS
// ==========================================

export async function getInquiriesByStatus(status: InquiryStatus) {
  return prisma.inquiry.findMany({
    where: { status },
    orderBy: {
      createdAt: "desc",
    },
  });
}

// ==========================================
// GET INQUIRY COUNT
// ==========================================

export async function getInquiryCount() {
  return prisma.inquiry.count();
}

// ==========================================
// GET INQUIRY STATUS COUNTS
// ==========================================

export async function getInquiryStatusCounts() {
  return prisma.inquiry.groupBy({
    by: ["status"],
    _count: {
      id: true,
    },
  });
}

// ==========================================
// CREATE INQUIRY
// ==========================================

export async function createInquiry(data: CreateInquiryInput) {
  return prisma.inquiry.create({
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
      inquiryType: data.inquiryType ?? "GENERAL",
      serviceName: data.serviceName,
      sourcePage: data.sourcePage,
    },
  });
}

// ==========================================
// UPDATE INQUIRY
// ==========================================

export async function updateInquiry(
  id: string,
  data: UpdateInquiryInput
) {
  return prisma.inquiry.update({
    where: { id },
    data,
  });
}

// ==========================================
// UPDATE INQUIRY STATUS
// ==========================================

export async function updateInquiryStatus(
  id: string,
  status: InquiryStatus,
  adminNotes?: string | null
) {
  return prisma.inquiry.update({
    where: { id },
    data: {
      status,
      adminNotes,
      respondedAt:
        status === "RESPONDED" ? new Date() : undefined,
    },
  });
}

// ==========================================
// DELETE INQUIRY
// ==========================================

export async function deleteInquiry(id: string) {
  return prisma.inquiry.delete({
    where: { id },
  });
}
