import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { validateClient, validateRedirectUri } from "@/lib/oauth2-config";
import { createAuthorizationCode } from "@/lib/oauth2-store";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  // Extract OAuth2 parameters
  const clientId = searchParams.get("client_id");
  const redirectUri = searchParams.get("redirect_uri");
  const responseType = searchParams.get("response_type");
  const scope = searchParams.get("scope");
  const state = searchParams.get("state");
  const codeChallenge = searchParams.get("code_challenge");
  const codeChallengeMethod = searchParams.get("code_challenge_method");

  // Validate required parameters
  if (!clientId || !redirectUri || responseType !== "code") {
    return NextResponse.json(
      { error: "invalid_request", error_description: "Missing required parameters or invalid response_type" },
      { status: 400 }
    );
  }

  // Validate client
  const client = validateClient(clientId);
  if (!client) {
    return NextResponse.json(
      { error: "invalid_client", error_description: "Invalid client ID" },
      { status: 400 }
    );
  }

  // Validate redirect URI
  if (!validateRedirectUri(client, redirectUri)) {
    return NextResponse.json(
      { error: "invalid_redirect_uri", error_description: "Invalid redirect URI" },
      { status: 400 }
    );
  }

  // Check if user is authenticated
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session) {
    // Redirect to sign-up with all OAuth params preserved
    const signUpUrl = new URL("/auth/sign-up", request.nextUrl.origin);
    signUpUrl.searchParams.set("redirect", request.nextUrl.pathname + request.nextUrl.search);

    return NextResponse.redirect(signUpUrl);
  }

  // User is authenticated, generate authorization code
  const code = createAuthorizationCode({
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: scope || "openid profile email",
    user_id: session.user.id,
    code_challenge: codeChallenge || undefined,
    code_challenge_method: codeChallengeMethod || undefined,
  });

  // Redirect back to client with code
  const callbackUrl = new URL(redirectUri);
  callbackUrl.searchParams.set("code", code);
  if (state) callbackUrl.searchParams.set("state", state);

  return NextResponse.redirect(callbackUrl);
}