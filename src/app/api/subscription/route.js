import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET() {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ status: "free", plan_type: "basic" });
    }

    const userId = session.user.id;
    const rows = await sql`
      SELECT status, plan_type 
      FROM user_subscriptions 
      WHERE user_id = ${userId}
    `;

    if (rows.length === 0) {
      return Response.json({ status: "free", plan_type: "basic" });
    }

    return Response.json(rows[0]);
  } catch (error) {
    console.error("Error fetching subscription:", error);
    return Response.json(
      { error: "Failed to fetch subscription" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const { status, plan_type } = await request.json();

    const [updated] = await sql`
      INSERT INTO user_subscriptions (user_id, status, plan_type, updated_at)
      VALUES (${userId}, ${status}, ${plan_type}, CURRENT_TIMESTAMP)
      ON CONFLICT (user_id) DO UPDATE 
      SET status = EXCLUDED.status, 
          plan_type = EXCLUDED.plan_type, 
          updated_at = CURRENT_TIMESTAMP
      RETURNING *
    `;

    return Response.json({ subscription: updated });
  } catch (error) {
    console.error("Error updating subscription:", error);
    return Response.json(
      { error: "Failed to update subscription" },
      { status: 500 },
    );
  }
}
