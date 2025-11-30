import { PrismaClient } from "@prisma/client";
import nodemailer from "nodemailer";

const prisma = new PrismaClient();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER || "",
    pass: process.env.EMAIL_PASSWORD || "",
  },
});

export async function POST(request: Request) {
  try {
    const { name, email, phone, message } = await request.json();

    // Save to database
    const contact = await prisma.contact.create({
      data: { name, email, phone, message, status: "new" },
    });

    // Send email notification
    if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: "nguyenvantung2001dn@gmail.com",
        subject: `New Contact Form Submission from ${name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "N/A"}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
          <hr>
          <p>View this message in your admin dashboard at /admin</p>
        `,
      });
    }

    return Response.json({ success: true, data: contact });
  } catch (error) {
    console.error("Contact form error:", error);
    return Response.json({ error: "Failed to submit contact form" }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}

export async function GET() {
  try {
    const contacts = await prisma.contact.findMany({ orderBy: { createdAt: "desc" } });
    return Response.json(contacts);
  } finally {
    await prisma.$disconnect();
  }
}
