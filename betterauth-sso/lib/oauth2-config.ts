export interface OAuth2Client {
  client_id: string;
  client_secret: string;
  redirect_uris: string[];
  name: string;
  allowed_scopes: string[];
}

// In production, store this in database
export const oauth2Clients: Map<string, OAuth2Client> = new Map([
  [
    "_LAFh9eDLOrlEssUBcaFoHpwm1bkk_6R",
    {
      client_id: "_LAFh9eDLOrlEssUBcaFoHpwm1bkk_6R",
      client_secret: "your-client-secret-here", // Replace with actual secret in production
      redirect_uris: [
        "https://malikasadjaved.github.io/Hackathone_Book/auth/callback",
        "http://localhost:3000/Hackathone_Book/auth/callback",
        "http://localhost:3001/Hackathone_Book/auth/callback",
      ],
      name: "Hackathone Book App",
      allowed_scopes: ["openid", "profile", "email"],
    },
  ],
]);

export function validateClient(clientId: string): OAuth2Client | null {
  return oauth2Clients.get(clientId) || null;
}

export function validateRedirectUri(client: OAuth2Client, uri: string): boolean {
  return client.redirect_uris.includes(uri);
}