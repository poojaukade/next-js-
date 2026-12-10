
"use server";

import prisma from "@/lib/prisma";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email"),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
});

export async function submitContactMessage(formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Please enter valid contact details.",
    };
  }

  const { name, email, message } = validatedFields.data;

  try {
    await prisma.contactMessage.create({
      data: {
        name,
        email,
        message,
      },
    });

    return {
      success: true,
      message: "Your message has been submitted successfully!",
    };
  } catch (error) {
    console.error("Contact submission failed:", error);

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
