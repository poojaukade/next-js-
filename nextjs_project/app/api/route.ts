import prisma from "@/lib/prisma";

export async function GET() {
  const noteCount = await prisma.note.count();

  return Response.json({
    message: "Database connected successfully",
    noteCount,
  });
}