# BetterAuth OAuth2 SSO Data Model

## Feature: 002-betterauth-sso

**Created**: 2025-12-11
**Status**: Final
**Author**: Claude

## BetterAuth Core Entities

### User
- **id**: string (primary key)
- **email**: string (unique, not null)
- **emailVerified**: timestamp (nullable)
- **name**: string (nullable)
- **image**: string (nullable)
- **createdAt**: timestamp (not null, default: now)
- **updatedAt**: timestamp (not null, default: now)

### Session
- **id**: string (primary key)
- **userId**: string (foreign key to User, cascade delete)
- **expiresAt**: timestamp (not null)
- **ipAddress**: string (nullable)
- **userAgent**: string (nullable)

### Account
- **id**: string (primary key)
- **userId**: string (foreign key to User, cascade delete)
- **providerId**: string (not null)
- **providerAccountId**: string (not null)
- **refreshToken**: string (nullable)
- **accessToken**: string (nullable)
- **expiresAt**: timestamp (nullable)
- **tokenType**: string (nullable)
- **scope**: string (nullable)
- **idToken**: string (nullable)
- **sessionState**: string (nullable)

### Verification
- **id**: string (primary key)
- **identifier**: string (not null)
- **value**: string (not null)
- **expiresAt**: timestamp (not null)

## OAuth2-Specific Entities

### OAuth2Client
- **client_id**: string (primary key)
- **client_secret**: string (not null)
- **redirect_uris**: string[] (not null)
- **name**: string (not null)
- **allowed_scopes**: string[] (not null)
- **created_at**: timestamp (not null, default: now)
- **updated_at**: timestamp (not null, default: now)

### AuthorizationCode
- **code**: string (primary key, base64url encoded)
- **client_id**: string (foreign key to OAuth2Client)
- **redirect_uri**: string (not null)
- **scope**: string (not null)
- **user_id**: string (foreign key to User)
- **code_challenge**: string (nullable, for PKCE)
- **code_challenge_method**: string (nullable, default: "S256")
- **expires_at**: number (not null, timestamp in milliseconds)
- **used**: boolean (not null, default: false)
- **created_at**: timestamp (not null, default: now)

## Relationships

1. **User** → **Session** (one-to-many)
   - A user can have multiple active sessions

2. **User** → **Account** (one-to-many)
   - A user can have multiple social accounts

3. **User** → **AuthorizationCode** (one-to-many)
   - A user can have multiple authorization codes (though they should be short-lived)

4. **OAuth2Client** → **AuthorizationCode** (one-to-many)
   - A client can have multiple authorization codes issued

## Validation Rules

### User
- Email must be unique
- Email must be properly formatted
- Name must not exceed 255 characters

### Session
- ExpiresAt must be in the future
- Session must be deleted when user is deleted

### OAuth2Client
- Client ID must be unique
- Redirect URIs must be properly formatted URLs
- Allowed scopes must be valid OAuth2 scopes

### AuthorizationCode
- Code must be unique
- ExpiresAt must be within 10 minutes of creation
- Code can only be used once
- Code must not be expired when used
- Client ID and redirect URI must match when validating

## State Transitions

### AuthorizationCode
- **Created**: When authorization request is approved
- **Used**: When code is exchanged for tokens (used field set to true)
- **Expired**: When expires_at timestamp is reached (automatic cleanup)