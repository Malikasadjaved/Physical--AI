# API Contracts: Better-Auth Signup/Signin and Chatbot Access

**Feature Branch**: `001-better-auth-chatbot` | **Date**: 2025-12-04 | **Plan**: specs/001-better-auth-chatbot/plan.md

This document outlines the API endpoints and their expected request/response structures for the backend services related to user authentication via "better-auth" and restricted chatbot access.

## Authentication Endpoints (`/auth` prefix)

### 1. `POST /auth/signup`

*   **Description**: Registers a new user through the "better-auth" service.
*   **Request Body (`application/json`)**:
    ```json
    {
      "email": "user@example.com",
      "password": "StrongPassword123!",
      "onboardingData": {  // Optional, if collected during signup
        "softwareBackground": "Python, React",
        "hardwareBackground": "NVIDIA Jetson"
      }
    }
    ```
*   **Response (`200 OK`, `application/json`)**:
    ```json
    {
      "accessToken": "<jwt_access_token>",
      "refreshToken": "<jwt_refresh_token>",
      "userId": "<better_auth_user_id>"
    }
    ```
*   **Errors**:
    *   `400 Bad Request`: Invalid input (e.g., malformed email, weak password).
    *   `409 Conflict`: User with provided email already exists.
    *   `500 Internal Server Error`: Failure to communicate with external "better-auth" service or other backend issues.

### 2. `POST /auth/signin`

*   **Description**: Authenticates an existing user through the "better-auth" service.
*   **Request Body (`application/json`)**:
    ```json
    {
      "email": "user@example.com",
      "password": "StrongPassword123!"
    }
    ```
*   **Response (`200 OK`, `application/json`)**:
    ```json
    {
      "accessToken": "<jwt_access_token>",
      "refreshToken": "<jwt_refresh_token>",
      "userId": "<better_auth_user_id>"
    }
    ```
*   **Errors**:
    *   `400 Bad Request`: Invalid input (e.g., malformed email).
    *   `401 Unauthorized`: Invalid credentials (e.g., incorrect password).
    *   `500 Internal Server Error`: Failure to communicate with external "better-auth" service or other backend issues.

### 3. `POST /auth/refresh`

*   **Description**: Obtains a new `accessToken` using a valid `refreshToken`. This endpoint would typically be protected or have specific security considerations (e.g., rate limiting, `HttpOnly` cookie usage).
*   **Request Body (`application/json`)**:
    ```json
    {
      "refreshToken": "<jwt_refresh_token>"
    }
    ```
*   **Response (`200 OK`, `application/json`)**:
    ```json
    {
      "accessToken": "<new_jwt_access_token>",
      "refreshToken": "<optional_new_jwt_refresh_token>" // Refresh token rotation
    }
    ```
*   **Errors**:
    *   `400 Bad Request`: Invalid input (e.g., missing refresh token).
    *   `401 Unauthorized`: Expired or invalid refresh token.

### 4. `POST /auth/logout`

*   **Description**: Invalidates the user's current session/tokens on the backend and/or with "better-auth".
*   **Request Body (`application/json`, optional)**:
    ```json
    {
      "refreshToken": "<jwt_refresh_token>" // To explicitly invalidate server-side
    }
    ```
*   **Response (`204 No Content`)**:
    *   Successful logout, no content returned.
*   **Errors**:
    *   `500 Internal Server Error`: Failure during token invalidation.

## Chatbot Endpoints (`/chatbot` prefix)

### 1. `POST /chatbot/interact`

*   **Description**: Allows an authenticated user to send a message to the chatbot and receive a response.
*   **Request Headers**:
    *   `Authorization`: `Bearer <accessToken>` (Mandatory for authentication).
*   **Request Body (`application/json`)**:
    ```json
    {
      "message": "What is ROS 2?",
      "conversationId": "<uuid>" // Optional, for continuing a conversation
    }
    ```
*   **Response (`200 OK`, `application/json`)**:
    ```json
    {
      "response": "ROS 2 (Robot Operating System 2) is a flexible framework...",
      "conversationId": "<uuid>"
    }
    ```
*   **Errors**:
    *   `401 Unauthorized`: No authentication token provided or token is malformed/expired.
    *   `403 Forbidden`: Authentication token is valid but the user does not have permission to access the chatbot (e.g., insufficient roles).
    *   `500 Internal Server Error`: An error occurred within the chatbot processing or an external dependency failure.
