# Me-API Playground

A take-home assessment project for **Backend & AI Intern** role.  
This app stores my candidate profile in a MongoDB database, exposes APIs to query profile data, and provides a minimal frontend to view/search my details.

## Live URL
https://me-api-playground-tvy7.vercel.app/


---

## ⚙️ Tech Stack / Architecture
- **Frontend:** Next.js (Pages Router), TypeScript, TailwindCSS  
- **Backend:** Next.js API Routes, Express-style handlers  
- **Database:** MongoDB Atlas (via Mongoose ODM)  
- **Deployment:** Vercel (frontend) + MongoDB Atlas (DB)  


---

## 🗄️ Database Schema

**Collection: `candidates`**
```js
{
  name: String,
  email: { type: String, unique: true },
  education: String,
  skills: [String],
  projects: [
    {
      title: String,
      description: String,
      links: [String],
      skills: [String]
    }
  ],
  work: [
    {
      company: String,
      role: String,
      duration: String,
      description: String
    }
  ],
  links: {
    github: String,
    linkedin: String,
    portfolio: String
  }
}
```
## 🛠️ Setup

### 🔹 Local Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/me-api-playground.git
   cd me-api-playground

   Install dependencies
   npm install
   Environment Variables
    Create a .env.local file in the project root:

    MONGODB_URI="your-mongodb-atlas-connection-uri"


    Replace your-mongodb-atlas-connection-uri with your actual MongoDB Atlas URI (with username, password, cluster, and db name).

    Example:

    MONGODB_URI="mongodb+srv://<username>:<password>@cluster0.mongodb.net/me-api-playground"


    Seed the database with my profile
    This clears any old data and inserts my profile from src/scripts/seed.ts.

    npm run seed


    Run the development server

    npm run dev


    Open http://localhost:3000
    to view the app.

    API base URL (local): http://localhost:3000/api


#
### Production / Deployment Setup
```
Frontend & Backend Hosting

This project is a Next.js full-stack app (frontend + API routes).

Easiest way: Deploy to Vercel.

Steps:

Push your repo to GitHub.

Go to https://vercel.com
 → New Project → Import your GitHub repo.

Configure environment variable in Vercel:

MONGODB_URI="your-mongodb-atlas-connection-uri"

Deploy.

✅ Vercel will build both frontend & backend automatically.

Database

Use MongoDB Atlas for production database.

Ensure you have:

Added your Vercel domain (e.g., https://me-api-playground.vercel.app) to Atlas Network Access → IP Whitelist.

User credentials for DB are correct in MONGODB_URI.

Accessing the app

Frontend (Profile UI): https://<your-vercel-app>.vercel.app

API Base: https://<your-vercel-app>.vercel.app/api

Example: https://me-api-playground.vercel.app/api/profile
```

# API Test Commands (cURL)

Use these commands to quickly test the API after running locally (`http://localhost:3000`) or on production (`https://<your-vercel-app>.vercel.app`).

---

### 1. Health Check
```bash
curl -X GET http://localhost:3000/api/health

curl -X GET http://localhost:3000/api/profile

curl -X GET http://localhost:3000/api/projects

curl -X GET "http://localhost:3000/api/projects?skill=Next.js"

curl -X GET "http://localhost:3000/api/search?q=resume"

curl -X PUT http://localhost:3000/api/profile \
  -H "Content-Type: application/json" \
  -d '{
    "education": "B.Tech in Computer Science & Engineering, Manipal University Jaipur (2022–2026, GPA 8.1/10)",
    "skills": ["React", "Next.js", "TypeScript", "MongoDB", "TailwindCSS", "Node.js", "AI/ML"]
  }'
```
## ⚠️ Known Limitations

- **Authentication:** No authentication implemented. All write operations (create/update profile) are open — suitable only for demo purposes.  
- **UI:** The frontend is minimal and designed for functionality rather than production-level design polish.  
- **Single User Only:** The database is seeded with one candidate profile (myself). Multi-user support is not implemented.  
- **Features Missing:** Pagination, rate limiting, and request validation are not included.  
- **Testing:** No automated test suite is provided. API testing is expected via cURL/Postman.  
- **Error Handling:** Basic error handling only — advanced logging/monitoring not yet added.  

## 📄 Resume

[View Resume (Google Drive Link)](https://drive.google.com/file/d/12rCMVgjWJAi7byPKWdhhKtmidskWKRIt/view?usp=drive_link)





   




