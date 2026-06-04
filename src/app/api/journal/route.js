import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET() {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const entries = await sql`
      SELECT * FROM entries 
      WHERE user_id = ${userId} 
      ORDER BY created_at DESC
    `;
    return Response.json({ entries });
  } catch (error) {
    console.error("Error fetching entries:", error);
    return Response.json({ error: "Failed to fetch entries" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const { content, mood, tags } = await request.json();

    if (!content || !mood) {
      return Response.json(
        { error: "Content and mood are required" },
        { status: 400 },
      );
    }

    const [newEntry] = await sql`
      INSERT INTO entries (user_id, content, mood, tags)
      VALUES (${userId}, ${content}, ${mood}, ${tags || []})
      RETURNING *
    `;

    return Response.json({ entry: newEntry });
  } catch (error) {
    console.error("Error creating entry:", error);
    return Response.json({ error: "Failed to create entry" }, { status: 500 });
  }
}
