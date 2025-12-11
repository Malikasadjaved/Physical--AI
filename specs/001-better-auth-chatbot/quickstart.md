# Quickstart Guide: Better-Auth Signup/Signin and Chatbot Access

**Feature Branch**: `001-better-auth-chatbot` | **Date**: 2025-12-04 | **Plan**: specs/001-better-auth-chatbot/plan.md

This guide provides a quick overview of how to set up and get started with the "better-auth" signup/signin feature and restricted chatbot access.

## 1. Prerequisites

Before you begin, ensure you have the following:

*   Access to the "better-auth" service and its API credentials (Client ID, Client Secret, etc.).
*   Python 3.11+ and `pip` installed for the backend.
*   Node.js and `npm` (or `yarn`) installed for the frontend.
*   Familiarity with FastAPI and Docusaurus/React.

## 2. Backend Setup (`apps/chatbot_backend`)

### 2.1. Environment Variables

Create a `.env` file in the `apps/chatbot_backend` directory with the following variables, replacing placeholders with your actual "better-auth" credentials and a strong JWT secret:

```dotenv
BETTER_AUTH_CLIENT_ID="your_better_auth_client_id"
BETTER_AUTH_CLIENT_SECRET="your_better_auth_client_secret"
JWT_SECRET_KEY="your_super_secret_jwt_key_here" # Generate a strong random key
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7
DATABASE_URL="your_neon_postgres_database_url"
```

### 2.2. Install Dependencies

Navigate to the `apps/chatbot_backend` directory and install the required Python packages:

```bash
cd apps/chatbot_backend
pip install -r requirements.txt # (Ensure better-auth SDK, python-jose, passlib[bcrypt] are included)
```

### 2.3. Run the Backend Server

Start the FastAPI application:

```bash
uvicorn main:app --reload
```

This will typically run on `http://127.0.0.1:8000`.

## 3. Frontend Setup (`apps/textbook`)

### 3.1. Environment Variables

Create a `.env` file in the `apps/textbook` directory:

```dotenv
REACT_APP_BETTER_AUTH_CLIENT_ID="your_better_auth_client_id_for_frontend"
REACT_APP_BACKEND_API_URL="http://localhost:8000"
```

### 3.2. Install Dependencies

Navigate to the `apps/textbook` directory and install Node.js packages:

```bash
cd apps/textbook
npm install # or yarn install
```

### 3.3. Run the Frontend Application

Start the Docusaurus development server:

```bash
npm run start # or yarn start
```

This will typically open in your browser at `http://localhost:3000`.

## 4. Testing the Feature

This feature includes automated unit, integration, and end-to-end tests. For detailed instructions on how to run these tests, please refer to the [Testing Instructions in CLAUDE.md](../../../CLAUDE.md#testing-instructions) file.

### Manual Verification Steps
In addition to automated tests, you can manually verify the feature by following these steps:

1.  **Signup**: Access the frontend, navigate to the signup page, and create a new user account through the "better-auth" integration.
2.  **Signin**: After signup, or with an existing account, sign in through the frontend.
3.  **Access Chatbot**: Navigate to the chatbot page. As an authenticated user, you should have full access.
4.  **Unauthorized Access**: Log out or open a new incognito window. Attempt to access the chatbot page directly. You should be redirected to the signin page.
5.  **API Security**: Using tools like Postman or `curl`, try to call a protected chatbot API endpoint without an `Authorization` header. Verify that you receive a `401 Unauthorized` response.


## Next Steps

Refer to `specs/001-better-auth-chatbot/data-model.md` for entity details and `specs/001-better-auth-chatbot/contracts/README.md` for API endpoint specifications.
