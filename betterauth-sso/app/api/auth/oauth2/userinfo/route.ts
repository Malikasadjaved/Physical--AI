import { NextRequest, NextResponse } from "next/server";
import { verify } from "jsonwebtoken";
import { sql } from "@vercel/postgres"; // Changed from Pool

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");

  if (!authHeader?.startsWith("Bearer ")) {
    return NextResponse.json({ error: "invalid_token" }, { status: 401 });
  }

  const token = authHeader.substring(7);

  try {
    const decoded = verify(token, process.env.BETTER_AUTH_SECRET!) as any;

    // Use sql instead of pool.query:
    const result = await sql`
      SELECT id, email, name, image
      FROM "user"
      WHERE id = ${decoded.sub}
    `;

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "invalid_token" }, { status: 401 });
    }

    const user = result.rows[0];
    const scopes = decoded.scope.split(" ");

    return NextResponse.json({
      sub: user.id,
      email: scopes.includes("email") ? user.email : undefined,
      name: scopes.includes("profile") ? user.name : undefined,
      picture: scopes.includes("profile") ? user.image : undefined,
    });
  } catch (error) {
    return NextResponse.json({ error: "invalid_token" }, { status: 401 });
  }
}