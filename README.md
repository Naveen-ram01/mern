# CEOFactory Mini CRM Opportunity Tracker

A full-stack MERN CRM app for tracking sales opportunities in a shared pipeline.

## Tech Stack

- Frontend: React + Vite, Axios, CSS
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Auth: JWT, bcrypt password hashing
- Database: MongoDB Atlas or local MongoDB

## Features

- Register and login with JWT authentication
- Passwords hashed using bcrypt
- Create, view, update, and delete opportunities
- All authenticated users can view the shared pipeline
- Only the creator can edit/delete their own opportunities
- Backend ownership validation using JWT user identity
- Stage and priority filters
- Dashboard summary cards
- Responsive UI

## Folder Structure

```txt
backend/
  src/config/db.js
  src/controllers/authController.js
  src/controllers/opportunityController.js
  src/middleware/authMiddleware.js
  src/middleware/errorMiddleware.js
  src/models/User.js
  src/models/Opportunity.js
  src/routes/authRoutes.js
  src/routes/opportunityRoutes.js
  src/server.js
frontend/
  src/components
  src/context
  src/pages
  src/services/api.js
```

## Local Setup

### Backend

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

For Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
npm run dev
```

Backend `.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ceofactory_crm
JWT_SECRET=replace_with_strong_secret
JWT_EXPIRES_IN=2h
CORS_ORIGIN=http://localhost:5173
```

### Frontend

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Frontend `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Open frontend at `http://localhost:5173`.

## API Details

### Auth

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login and receive JWT |
| GET | `/api/auth/me` | Get logged-in profile |

### Opportunities

All opportunity routes require:

```txt
Authorization: Bearer <token>
```

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/opportunities` | Logged-in users view all |
| POST | `/api/opportunities` | Logged-in users create |
| GET | `/api/opportunities/:id` | Logged-in users view one |
| PUT | `/api/opportunities/:id` | Only owner updates |
| DELETE | `/api/opportunities/:id` | Only owner deletes |

## Deployment Steps

### 1. MongoDB Atlas

1. Create MongoDB Atlas account.
2. Create free M0 cluster.
3. Create database user.
4. Go to Network Access and add your IP, or use `0.0.0.0/0` for testing.
5. Copy connection string.
6. Replace username, password, and database name.

Example:

```env
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ceofactory_crm?retryWrites=true&w=majority
```

### 2. Deploy Backend on Render

1. Push project to GitHub.
2. Go to Render → New → Web Service.
3. Connect GitHub repo.
4. Use these settings:

| Setting | Value |
|---|---|
| Root Directory | `backend` |
| Build Command | `npm install` |
| Start Command | `npm start` |

5. Add environment variables:

```env
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_strong_secret_key
JWT_EXPIRES_IN=2h
CORS_ORIGIN=https://your-frontend-domain.vercel.app
```

6. Deploy and copy backend URL, for example:

```txt
https://ceofactory-crm-backend.onrender.com
```

### 3. Deploy Frontend on Vercel

1. Go to Vercel → Add New Project.
2. Import same GitHub repo.
3. Set Root Directory as `frontend`.
4. Add environment variable:

```env
VITE_API_URL=https://your-render-backend-url.onrender.com/api
```

5. Deploy and copy frontend live URL.

### 4. Final CORS Update

After Vercel deploy, go back to Render backend env vars and set:

```env
CORS_ORIGIN=https://your-vercel-frontend-url.vercel.app
```

Redeploy backend.

## Submission Checklist

- GitHub repo link
- Live frontend link
- Live backend API link
- Test credentials if needed

Registration is enabled, so users can create their own account.

## Known Limitations

- No pagination yet
- No automated tests included
- No file attachments for opportunities
