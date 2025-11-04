# ResearchHub Backend API

Backend API server for the ResearchHub Academic Flow Kit, built with Express.js and Clerk authentication.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or Bun
- Clerk account and API keys

### Installation

```bash
npm install
```

### Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Add your Clerk credentials to `.env`:
```env
CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
PORT=3001
FRONTEND_URL=http://localhost:5173
```

### Development

```bash
npm run dev
```

Server will start on http://localhost:3001

### Production Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/          # Configuration files
│   │   ├── index.ts
│   │   └── clerk.ts
│   ├── controllers/     # Business logic
│   │   ├── authController.ts
│   │   ├── projectsController.ts
│   │   ├── tasksController.ts
│   │   ├── messagesController.ts
│   │   └── profileController.ts
│   ├── middleware/      # Express middleware
│   │   ├── clerk.ts
│   │   ├── cors.ts
│   │   └── errorHandler.ts
│   ├── routes/          # API routes
│   │   ├── auth.ts
│   │   ├── projects.ts
│   │   ├── tasks.ts
│   │   ├── messages.ts
│   │   ├── profile.ts
│   │   └── index.ts
│   ├── types/           # TypeScript types
│   │   └── index.ts
│   └── server.ts        # Main server file
├── package.json
├── tsconfig.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `GET /api/auth/me` - Get current user
- `PATCH /api/auth/me` - Update user metadata
- `GET /api/auth/verify` - Verify token

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Messages
- `GET /api/messages` - Get all messages
- `GET /api/messages/conversation/:otherUserId` - Get conversation
- `POST /api/messages` - Send message
- `PATCH /api/messages/:id/read` - Mark as read
- `DELETE /api/messages/:id` - Delete message

### Profile
- `GET /api/profile` - Get current user profile
- `PUT /api/profile` - Update profile
- `GET /api/profile/:userId` - Get user profile by ID

### Health Check
- `GET /api/health` - Health check endpoint

## 🔐 Authentication

All API endpoints (except health check) require Clerk authentication. Include the Clerk session token in the Authorization header:

```
Authorization: Bearer <clerk_session_token>
```

## 🛠️ Development

The backend uses in-memory storage for demonstration. In production, replace with a proper database (PostgreSQL, MongoDB, etc.).

## 📝 License

MIT

