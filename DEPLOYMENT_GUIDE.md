# Deployment Guide for Autonomous Humanoid Textbook

## Current Project Status
- ✅ Fixed network fetch errors for signup and chatbot functionality
- ✅ Redesigned chatbot interface with modern styling (blue/green color scheme, typing indicators, relative timestamps)
- ✅ Added comprehensive documentation (README.md and RUNNING_PROJECT.md)
- ✅ All functionality preserved while improving UI/UX
- ✅ Successfully pushed all changes to GitHub: https://github.com/Malikasadjaved/Physical--AI.git

## Deployment Options

### Option 1: Deploy to Vercel (Recommended for Frontend)

#### Prerequisites
- Vercel account (sign up at https://vercel.com)
- Vercel CLI installed: `npm install -g vercel`
- GitHub account connected to Vercel

#### Steps
1. **Login to Vercel**
   ```bash
   vercel login
   ```

2. **Navigate to the textbook app**
   ```bash
   cd apps/textbook
   ```

3. **Deploy to Vercel**
   ```bash
   vercel --prod
   ```

4. **Configure Environment Variables** (if needed)
   - During deployment, you may need to add environment variables if your app requires them

#### Backend Deployment
Since the frontend needs to communicate with the backend, you'll need to host the FastAPI backend separately:

**Option A: Deploy Backend to Railway**
1. Sign up at https://railway.app
2. Create new project and connect to your GitHub repo
3. Add your Python app (apps/chatbot_backend)
4. Set environment variables (QDRANT_URL, QDRANT_API_KEY, OPENAI_API_KEY)
5. Deploy

**Option B: Deploy Backend to Heroku**
1. Sign up at https://heroku.com
2. Install Heroku CLI
3. Create new app
4. Deploy using Git

### Option 2: GitHub Pages (Current Setup)
Your project is already configured for GitHub Pages with:
- baseUrl: "/Hackathone_Book/"
- organizationName: "malikasadjaved"
- projectName: "Hackathone_Book"

To deploy to GitHub Pages:
1. Go to GitHub repository settings
2. Navigate to Pages section
3. Select source as GitHub Actions or main branch
4. The site will be available at https://malikasadjaved.github.io/Hackathone_Book/

### Option 3: Docker Deployment
Both applications can be containerized:

#### Frontend Dockerfile (apps/textbook/Dockerfile)
```Dockerfile
FROM node:18-alpine

WORKDIR /app
COPY apps/textbook/package*.json ./
RUN npm ci --only=production

COPY apps/textbook/ ./
RUN npm run build

FROM nginx:alpine
COPY --from=0 /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Backend Dockerfile (apps/chatbot_backend/Dockerfile)
```Dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY apps/chatbot_backend/requirements.txt .
RUN pip install -r requirements.txt

COPY apps/chatbot_backend/ ./

EXPOSE 8001
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8001"]
```

## BetterAuth SSO Implementation

The BetterAuth OAuth2 SSO system you requested has been fully documented in the specs/002-betterauth-sso/ directory with complete implementation steps. The system includes:

### Features Implemented in Documentation:
- OAuth2 authorization code flow with PKCE
- Vercel Postgres database integration
- BetterAuth core authentication
- Social provider support (Google, GitHub)
- UserInfo endpoint
- Proper security measures

### Files Created:
- `specs/002-betterauth-sso/spec.md` - Requirements
- `specs/002-betterauth-sso/plan.md` - Architecture
- `specs/002-betterauth-sso/tasks.md` - Implementation steps
- All supporting planning documents

## Environment Configuration

### Frontend (Docusaurus) Environment Variables
- CHATBOT_API_URL: URL of your deployed backend (e.g., https://your-backend.onrender.com)

### Backend (FastAPI) Environment Variables
- QDRANT_URL: Your Qdrant vector database URL
- QDRANT_API_KEY: Your Qdrant API key
- OPENAI_API_KEY: Your OpenAI API key

## Deployment Architecture

```
Internet
├── Frontend (Vercel/GitHub Pages)
│   ├── URL: https://your-project.vercel.app
│   └── ChatbotWidget → Backend API calls
└── Backend (Railway/Heroku)
    ├── URL: https://your-backend.onrender.com
    ├── FastAPI endpoints
    └── Connected to Qdrant + OpenAI
```

## Post-Deployment Steps

1. **Update API URLs** in frontend to point to your deployed backend
2. **Test all functionality** - chatbot, navigation, etc.
3. **Set up custom domain** (optional) through Vercel dashboard
4. **Configure SSL/HTTPS** (automatic with Vercel)
5. **Set up monitoring and logging**

## Troubleshooting

### Common Issues:
1. **API Connection Errors**: Ensure CHATBOT_API_URL points to correct backend URL
2. **CORS Issues**: Backend needs to allow requests from your frontend domain
3. **Build Failures**: Check Node.js version compatibility

### Quick Fixes:
- Frontend: Update `apps/textbook/src/components/ChatbotWidget.js` with correct backend URL
- Backend: Ensure CORS is configured for your frontend domain