import sql from "@/app/api/utils/sql";

export async function GET() {
  try {
    const tips =
      await sql`SELECT * FROM wellness_tips ORDER BY created_at DESC`;
    return Response.json({ tips });
  } catch (error) {
    console.error("Error fetching wellness tips:", error);
    return Response.json({ error: "Failed to fetch tips" }, { status: 500 });
  }
}
