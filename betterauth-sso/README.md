# BetterAuth SSO Provider

An OAuth2 Single Sign-On provider built with BetterAuth and Vercel Postgres.

## Features

- OAuth2 authorization code flow with PKCE
- Vercel Postgres database integration
- BetterAuth for core authentication
- User registration and authentication
- Secure token generation and validation
- UserInfo endpoint compliant with OIDC standards

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- Vercel Postgres database

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file with the following variables:
```env
# Database
POSTGRES_URL="your-vercel-postgres-url"

# Better Auth
BETTER_AUTH_SECRET="your-super-secret-key-minimum-32-characters-long"
BETTER_AUTH_URL="http://localhost:3000"

# OAuth2 Settings
OAUTH2_ISSUER="http://localhost:3000"
```

## Running the Application

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## OAuth2 Endpoints

- **Authorization**: `GET /api/auth/oauth2/authorize`
- **Token Exchange**: `POST /api/auth/oauth2/token`
- **UserInfo**: `GET /api/auth/oauth2/userinfo`

### Authorization Code Flow with PKCE

1. Redirect users to the authorization endpoint:
   ```
   GET /api/auth/oauth2/authorize?client_id=CLIENT_ID&redirect_uri=REDIRECT_URI&response_type=code&scope=SCOPES&state=STATE&code_challenge=CODE_CHALLENGE&code_challenge_method=S256
   ```

2. Exchange authorization code for tokens:
   ```
   POST /api/auth/oauth2/token
   Content-Type: application/x-www-form-urlencoded

   grant_type=authorization_code&code=AUTH_CODE&redirect_uri=REDIRECT_URI&client_id=CLIENT_ID&client_secret=CLIENT_SECRET&code_verifier=CODE_VERIFIER
   ```

## Configuration

OAuth2 clients are configured in `lib/oauth2-config.ts`. Add new clients to the `oauth2Clients` map with the required configuration.

## Deployment

### Vercel

1. Push your code to a Git repository
2. Connect your repository to Vercel
3. Add the required environment variables in the Vercel dashboard
4. Deploy!

## Security Considerations

- Use strong, unique secrets for `BETTER_AUTH_SECRET`
- Validate redirect URIs to prevent open redirect vulnerabilities
- Use HTTPS in production
- Implement proper rate limiting for authentication endpoints
- Regularly rotate client secrets

## API Reference

### Authorization Endpoint
`GET /api/auth/oauth2/authorize`

Parameters:
- `client_id` (required): The client identifier
- `redirect_uri` (required): The redirection URI
- `response_type` (required): Must be "code"
- `scope` (optional): The scope of the access request
- `state` (optional): Opaque value for CSRF protection
- `code_challenge` (optional): PKCE code challenge
- `code_challenge_method` (optional): PKCE code challenge method

### Token Endpoint
`POST /api/auth/oauth2/token`

Form parameters:
- `grant_type` (required): Must be "authorization_code"
- `code` (required): The authorization code
- `redirect_uri` (required): The redirection URI
- `client_id` (required): The client identifier
- `client_secret` (required): The client secret
- `code_verifier` (required if PKCE was used): PKCE code verifier

### UserInfo Endpoint
`GET /api/auth/oauth2/userinfo`

Headers:
- `Authorization: Bearer ACCESS_TOKEN`

Returns user information based on the token's scopes.