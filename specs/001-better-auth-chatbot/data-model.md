# Data Model: Better-Auth Signup/Signin and Chatbot Access

**Feature Branch**: `001-better-auth-chatbot` | **Date**: 2025-12-04 | **Spec**: specs/001-better-auth-chatbot/spec.md

## Entities

### User

**Description**: Represents an individual interacting with the system, authenticated via the "better-auth" service. This entity is the central point for authentication and authorization decisions within the application.

**Key Attributes**:

*   **`betterAuthId`**: (Mandatory) A unique identifier for the user as provided by the "better-auth" service. This will be the primary key or a unique foreign key reference to the external auth system. *(Corresponds to FR-001, FR-002, FR-003)*
*   **`isAuthenticated`**: (Derived/Transient) A boolean flag indicating the user's current authentication status within the application session. This is typically managed by tokens. *(Corresponds to FR-003, FR-004)*
*   **`accessToken`**: (Transient/Secure) The short-lived JWT access token issued by "better-auth" (or an intermediary service). Used for authorizing requests to protected resources. Managed client-side, potentially in-memory or `localStorage`. *(Corresponds to FR-003)*
*   **`refreshToken`**: (Secure) The long-lived token issued by "better-auth" (or an intermediary service) used to obtain new `accessToken`s. Managed securely, ideally in `HttpOnly` cookies. *(Corresponds to FR-003)*
*   **`roles`**: (Optional) A list or set of roles assigned to the user, if role-based access control (RBAC) is implemented for different levels of chatbot interaction or application features. Default to `["user"]`. *(Future extensibility, not directly in current FRs)*
*   **`onboardingData`**: (Optional) Structured data capturing the user's software and hardware background, collected during the initial signup process via "better-auth" or a subsequent profile step. This would be a JSONB field or a linked entity. *(Referenced in `constitution.md` for personalization, not directly in current FRs)*

**Relationships**:

*   **External**: Directly linked to the "better-auth" service for its primary identity and authentication management.
*   **Internal**: Chatbot interactions (e.g., message history, preferences) will be associated with the `User` entity via `betterAuthId`.

## Data Flow Considerations

1.  **Signup/Signin**: User interacts with frontend, which communicates with "better-auth" via the backend. "better-auth" authenticates and returns tokens. Backend might store a minimal `User` record or update `onboardingData` if applicable.
2.  **Authenticated Request**: Frontend sends `accessToken` (or triggers `refreshToken` flow) to backend for protected chatbot API calls. Backend verifies token, identifies `User` via `betterAuthId`, and authorizes access.
3.  **Chatbot Interaction**: All chatbot requests are associated with the authenticated `User`'s `betterAuthId` for logging, personalization, and access control.
