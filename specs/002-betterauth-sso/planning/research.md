# BetterAuth OAuth2 SSO Research & Decisions

## Feature: 002-betterauth-sso

**Created**: 2025-12-11
**Status**: Final
**Author**: Claude

## Decision: OAuth2 Authorization Code Flow with PKCE
**Rationale**: The authorization code flow with PKCE provides the highest level of security for public clients, preventing authorization code interception attacks. This is essential for SSO implementations where external applications need to authenticate users securely.

**Alternatives considered**:
- Implicit flow: Less secure, not recommended for modern applications
- Resource Owner Password Credentials: Requires sharing credentials with external apps
- Client Credentials: Only for machine-to-machine communication

## Decision: Vercel Postgres for Database Storage
**Rationale**: Vercel Postgres provides serverless database capabilities that scale automatically with the Next.js application. It integrates well with Vercel deployments and provides the necessary performance for authentication operations.

**Alternatives considered**:
- Neon: Also a good serverless option but Vercel Postgres has better integration
- PlanetScale: MySQL-based alternative but Postgres offers better JSON support
- SQLite: Not suitable for production multi-instance deployments

## Decision: BetterAuth for Authentication Core
**Rationale**: BetterAuth provides a well-designed authentication framework that handles the complex aspects of user management, session handling, and security best practices while allowing customization for OAuth2 integration.

**Alternatives considered**:
- NextAuth.js: Popular but less flexible for custom OAuth2 implementation
- Lucia Auth: Good alternative but less mature ecosystem
- Custom implementation: Would require significant security expertise

## Decision: PKCE Implementation for Public Clients
**Rationale**: PKCE (Proof Key for Code Exchange) prevents authorization code interception attacks, which is critical when external applications (public clients) are involved in the authentication flow.

**Implementation approach**:
- Use SHA-256 hashing for code challenges
- Generate random code verifiers per authorization request
- Validate code verifier against stored challenge during token exchange

## Decision: Separate OAuth2 Configuration Layer
**Rationale**: Keeping OAuth2 client configuration separate from BetterAuth configuration allows for flexible client management while maintaining security boundaries between the authentication system and OAuth2 flows.

**Implementation pattern**:
- Store client information in memory for development (database in production)
- Validate redirect URIs against registered clients
- Support multiple OAuth2 scopes (openid, profile, email)

## Decision: Token Format and Signing
**Rationale**: Using JWT tokens with the same secret as BetterAuth ensures consistency while providing standard token format that external applications expect.

**Security considerations**:
- Use HS256 algorithm with strong secret
- Include appropriate claims based on requested scopes
- Set reasonable expiration times (1 hour for access tokens)

## Decision: Authorization Code Storage Strategy
**Rationale**: For security and compliance, authorization codes should be short-lived, single-use tokens that are securely stored and cleaned up after use.

**Implementation approach**:
- Store in memory for development (Redis/DB in production)
- Set 10-minute expiration time
- Mark as used immediately after validation
- Implement cleanup for expired codes

## Security Best Practices Implemented
1. **PKCE**: Prevents authorization code interception
2. **State Parameter**: Prevents CSRF attacks
3. **Redirect URI Validation**: Prevents open redirect vulnerabilities
4. **Short-lived Authorization Codes**: Reduces exposure window
5. **Proper Token Scoping**: Limits access based on requested scopes
6. **Secure Token Storage**: Proper signing and validation