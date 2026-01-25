import { NextRequest, NextResponse } from "next/server";
import { validateClient } from "@/lib/oauth2-config";
import { validateAuthorizationCode } from "@/lib/oauth2-store";
import { sign } from "jsonwebtoken";
import { sql } from "@vercel/postgres"; // Changed from Pool

export async function POST(request: NextRequest) {
  try {
    const body = await request.formData();

    const grantType = body.get("grant_type");
    const code = body.get("code");
    const redirectUri = body.get("redirect_uri");
    const clientId = body.get("client_id");
    const clientSecret = body.get("client_secret");
    const codeVerifier = body.get("code_verifier");

    // Validate grant type
    if (grantType !== "authorization_code") {
      return NextResponse.json(
        { error: "unsupported_grant_type", error_description: "Only authorization_code grant type is supported" },
        { status: 400 }
      );
    }

    // Validate required fields
    if (!code || !redirectUri || !clientId) {
      return NextResponse.json(
        { error: "invalid_request", error_description: "Missing required parameters" },
        { status: 400 }
      );
    }

    // Validate client
    const client = validateClient(clientId as string);
    if (!client || client.client_secret !== clientSecret) {
      return NextResponse.json(
        { error: "invalid_client", error_description: "Invalid client credentials" },
        { status: 401 }
      );
    }

    // Validate authorization code
    const authCode = await validateAuthorizationCode(
      code as string,
      clientId as string,
      redirectUri as string,
      codeVerifier as string | undefined
    );

    if (!authCode) {
      return NextResponse.json(
        { error: "invalid_grant" },
        { status: 400 }
      );
    }

    // Use sql instead of pool.query:
    const result = await sql`
      SELECT id, email, name, image
      FROM "user"
      WHERE id = ${authCode.user_id}
    `;

    if (result.rowCount === 0) {
      return NextResponse.json(
        { error: "invalid_grant", error_description: "User not found" },
        { status: 400 }
      );
    }

    const user = result.rows[0];

    // Generate tokens
    const scopes = authCode.scope.split(" ");

    const accessToken = sign(
      {
        sub: user.id,
        client_id: clientId,
        scope: authCode.scope,
      },
      process.env.BETTER_AUTH_SECRET || "fallback-secret-for-development",
      { expiresIn: "1h" }
    );

    const idToken = sign(
      {
        sub: user.id,
        email: scopes.includes("email") ? user.email : undefined,
        name: scopes.includes("profile") ? user.name : undefined,
        picture: scopes.includes("profile") ? user.image : undefined,
        iss: process.env.OAUTH2_ISSUER || request.nextUrl.origin,
        aud: clientId,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 3600,
      },
      process.env.BETTER_AUTH_SECRET || "fallback-secret-for-development"
    );

    return NextResponse.json({
      access_token: accessToken,
      token_type: "Bearer",
      expires_in: 3600,
      id_token: idToken,
      scope: authCode.scope,
    });
  } catch (error) {
    console.error("Token endpoint error:", error);
    return NextResponse.json(
      { error: "server_error" },
      { status: 500 }
    );
  }
}