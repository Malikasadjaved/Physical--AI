# Quickstart Guide: BetterAuth OAuth2 SSO Implementation

## Feature: 002-betterauth-sso

**Date**: 2025-12-11
**Status**: Draft

## Overview

This guide provides the essential information needed to implement and run the BetterAuth-based OAuth2 SSO system with Vercel Postgres. The implementation provides authentication services for external applications using OAuth2 authorization code flow with PKCE.

## Prerequisites

- Node.js >= 18.x
- npm or yarn package manager
- Vercel account for deployment
- Vercel Postgres database
- Understanding of OAuth2 and PKCE concepts

## Getting Started

### 1. Clone and Setup the Repository
```bash
npx create-next-app@latest sso-provider --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd sso-provider
```

### 2. Install Required Dependencies
```bash
npm install better-auth @vercel/postgres
npm install @better-auth/cli -D
```

### 3. Environment Setup
Create `.env.local` file:
```env
# Database
POSTGRES_URL="your-vercel-postgres-url"

# Better Auth
BETTER_AUTH_SECRET="your-super-secret-key-minimum-32-characters-long"
BETTER_AUTH_URL="http://localhost:3000"

# OAuth2 Settings
OAUTH2_ISSUER="http://localhost:3000"
```

## Implementation Steps

### Step 1: Core Authentication Setup (P1 Priority)

#### 1.1 Configure BetterAuth with Vercel Postgres
Create `lib/auth.ts`:
```typescript
import { betterAuth } from "better-auth";
import { Pool } from "@vercel/postgres";

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
});

export const auth = betterAuth({
  database: {
    provider: "postgres",
    pool: pool,
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false, // Set to true in production
  },
  socialProviders: {
    // Add social providers if needed
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
});
```

#### 1.2 Create BetterAuth API Route
Create `app/api/auth/[...all]/route.ts`:
```typescript
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);
```

#### 1.3 Create Sign-Up Page
Create `app/auth/sign-up/page.tsx` with the form component in `components/auth/SignUpForm.tsx`

### Step 2: OAuth2 Authorization Flow (P1 Priority)

#### 2.1 Create OAuth2 Configuration
Create `lib/oauth2-config.ts` for client management:
```typescript
export interface OAuth2Client {
  client_id: string;
  client_secret: string;
  redirect_uris: string[];
  name: string;
  allowed_scopes: string[];
}

// In production, store this in database
export const oauth2Clients: Map<string, OAuth2Client> = new Map([
  // Register your OAuth2 clients here
]);
```

#### 2.2 Create Authorization Code Store
Create `lib/oauth2-store.ts` for managing authorization codes with proper expiration and single-use validation.

#### 2.3 Implement Authorization Endpoint
Create `app/api/auth/oauth2/authorize/route.ts`:
- Validate OAuth2 parameters (client_id, redirect_uri, response_type)
- Check if user is authenticated
- Generate authorization code with PKCE validation
- Redirect back to client with code

### Step 3: Token Exchange (P2 Priority)

#### 3.1 Implement Token Endpoint
Create `app/api/auth/oauth2/token/route.ts`:
- Validate authorization code and client credentials
- Generate access and ID tokens
- Return properly formatted token response

### Step 4: UserInfo Endpoint (P3 Priority)

#### 4.1 Implement UserInfo Endpoint
Create `app/api/auth/oauth2/userinfo/route.ts`:
- Validate access token
- Return user information based on token scopes
- Follow OIDC UserInfo response format

## Key Implementation Details

### OAuth2 Flow Process
1. External app redirects user to authorization endpoint with client_id, redirect_uri, etc.
2. User authenticates if not already logged in
3. System validates client and redirect URI
4. Authorization code is generated and returned to redirect URI
5. External app exchanges code for access token at token endpoint
6. External app uses access token to access UserInfo endpoint

### Security Considerations
- PKCE prevents authorization code interception
- Client validation prevents unauthorized access
- Short-lived authorization codes reduce exposure
- Proper token expiration and validation

### Component Structure
```
lib/
├── auth.ts (BetterAuth configuration)
├── oauth2-config.ts (Client management)
└── oauth2-store.ts (Authorization code storage)
app/
├── api/
│   └── auth/
│       ├── [...all]/ (BetterAuth routes)
│       └── oauth2/
│           ├── authorize/ (OAuth2 authorization)
│           ├── token/ (OAuth2 token exchange)
│           └── userinfo/ (UserInfo endpoint)
└── auth/
    └── sign-up/ (Sign-up page)
components/
└── auth/
    └── SignUpForm.tsx (Sign-up form component)
```

## Testing the Implementation

### Local Testing
1. Start development server: `npm run dev`
2. Access sign-up page: `http://localhost:3000/auth/sign-up`
3. Test OAuth2 flow with a sample client

### OAuth2 Flow Testing
1. Make authorization request to `http://localhost:3000/api/auth/oauth2/authorize`
2. Verify authorization code is returned to redirect URI
3. Exchange code for tokens at `http://localhost:3000/api/auth/oauth2/token`
4. Access user info at `http://localhost:3000/api/auth/oauth2/userinfo`

## Deployment to Vercel

### 1. Set Environment Variables in Vercel Dashboard
- BETTER_AUTH_SECRET
- BETTER_AUTH_URL (your production URL)
- POSTGRES_URL (auto-configured if using Vercel Postgres)

### 2. Deploy
```bash
vercel --prod
```

## Common Pitfalls to Avoid

1. **PKCE Implementation**: Ensure proper SHA-256 hashing for code challenges
2. **Redirect URI Validation**: Always validate against registered client URIs
3. **Token Security**: Use strong secrets and proper expiration policies
4. **Authorization Code Security**: Ensure single-use and short expiration
5. **Database Security**: Protect against SQL injection in custom queries