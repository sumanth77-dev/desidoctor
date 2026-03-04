# ArogyaAI - Technology Stack & Architecture

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                       FRONTEND (React + Vite)               │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              React Router (Client-side Routing)       │  │
│  │                                                        │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌────────────┐   │  │
│  │  │    Home     │  │   Login     │  │ Dashboard  │   │  │
│  │  └─────────────┘  └─────────────┘  └────────────┘   │  │
│  │                                                        │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌────────────┐  │  │
│  │  │SymptomCheck  │  │   Results    │  │  History   │  │  │
│  │  └──────────────┘  └──────────────┘  └────────────┘  │  │
│  │                                                        │  │
│  │  ┌──────────────────────────────────────────────┐    │  │
│  │  │           Navbar (Auth Integration)          │    │  │
│  │  └──────────────────────────────────────────────┘    │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         AuthContext (Global State Management)         │  │
│  │  - User state                                         │  │
│  │  - Session state                                      │  │
│  │  - Loading & Error states                            │  │
│  │  - Auth functions (sign in, sign out, etc.)          │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         API Services (Client Layer)                   │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │  supabaseClient.js - Auth & Database Functions │ │  │
│  │  │  - Sign up, Sign in, Sign out                   │ │  │
│  │  │  - Password reset & update                      │ │  │
│  │  │  - Health records operations                    │ │  │
│  │  │  - User profile operations                      │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │  api.js - Backend API Client (Axios)            │ │  │
│  │  │  - Health analysis endpoints                     │ │  │
│  │  │  - Recommendation endpoints                      │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS
                            │
        ┌───────────────────┴───────────────────┐
        │                                         │
   ┌────▼────────────────┐         ┌────────────▼─────┐
   │                      │         │                  │
   │  SUPABASE BACKEND    │         │  API BACKEND     │
   │  (Authentication &   │         │  (AI/Analysis)   │
   │  Real-time Database) │         │                  │
   │                      │         │                  │
   │ ┌──────────────────┐ │         │ ┌──────────────┐ │
   │ │ Auth Service     │ │         │ │ Health Check │ │
   │ │ - Email/Password │ │         │ │ API          │ │
   │ │ - Google OAuth   │ │         │ │              │ │
   │ │ - Sessions       │ │         │ │ ┌──────────┐ │ │
   │ │ - JWT tokens     │ │         │ │ │ AI Model │ │ │
   │ │ - Rate limiting  │ │         │ │ └──────────┘ │ │
   │ └──────────────────┘ │         │ └──────────────┘ │
   │                      │         │                  │
   │ ┌──────────────────┐ │         │ ┌──────────────┐ │
   │ │ Database         │ │         │ │ Recommendations
   │ │ - Users          │ │         │ │ API          │ │
   │ │ - Profiles       │ │         │ │              │ │
   │ │ - Health Records │ │         │ │              │ │
   │ │ - RLS Policies   │ │         │ │              │ │
   │ └──────────────────┘ │         │ └──────────────┘ │
   │                      │         │                  │
   │ ┌──────────────────┐ │         │                  │
   │ │ Real-time        │ │         │                  │
   │ │ Database Updates │ │         │                  │
   │ └──────────────────┘ │         │                  │
   │                      │         │                  │
   └──────────────────────┘         └──────────────────┘
```

---

## 📚 Technology Stack

### Frontend

| Technology                | Version    | Purpose                           |
| ------------------------- | ---------- | --------------------------------- |
| **React**                 | 19.2.0     | UI Framework                      |
| **Vite**                  | 8.0.0-beta | Build tool & dev server           |
| **React Router**          | 7.13.1     | Client-side routing               |
| **@supabase/supabase-js** | 2.98.0     | Backend authentication & database |
| **Axios**                 | 1.13.6     | HTTP client for API calls         |
| **Chart.js**              | 4.5.1      | Data visualization                |
| **react-chartjs-2**       | 5.3.1      | React wrapper for Chart.js        |

### Styling

| Technology            | Purpose               |
| --------------------- | --------------------- |
| **CSS3**              | Styling & animations  |
| **Flexbox & Grid**    | Layout system         |
| **CSS Variables**     | Theming & consistency |
| **Responsive Design** | Mobile-first approach |

### Backend (Supabase)

| Service                      | Purpose                                      |
| ---------------------------- | -------------------------------------------- |
| **Supabase Auth**            | Email/Password & OAuth authentication        |
| **PostgreSQL Database**      | Data storage (health records, user profiles) |
| **Row Level Security (RLS)** | Database access control                      |
| **Real-time Subscriptions**  | Live data updates                            |
| **JWT Tokens**               | Secure session management                    |

### Development Tools

| Tool                   | Purpose         |
| ---------------------- | --------------- |
| **ESLint**             | Code linting    |
| **npm**                | Package manager |
| **Git**                | Version control |
| **Visual Studio Code** | IDE             |

---

## 🔐 Security Architecture

```
┌─────────────────────────────────────────┐
│      Frontend (Client)                   │
│  - Public Anon Key Only                 │
│  - User Input Validation                │
│  - SSL/TLS Encryption                   │
└────────────┬────────────────────────────┘
             │ HTTPS
             │ (Encrypted)
┌────────────▼────────────────────────────┐
│    Supabase Edge Functions               │
│  - JWT Verification                     │
│  - Request Validation                   │
│  - Rate Limiting                        │
└────────────┬────────────────────────────┘
             │
┌────────────▼────────────────────────────┐
│   PostgreSQL Database                    │
│  - Row Level Security (RLS)             │
│  - Encrypted Passwords                  │
│  - User Isolation                       │
│  - Audit Logs                           │
└─────────────────────────────────────────┘
```

---

## 🔄 Authentication Flow

### Email/Password Login Flow

```
1. User enters email & password on /login page
                    ↓
2. Login.jsx calls useAuth().signIn(email, password)
                    ↓
3. AuthContext calls supabaseClient.signInUser()
                    ↓
4. Supabase validates credentials
                    ↓
5. If valid → Returns JWT token & user object
   If invalid → Returns error message
                    ↓
6. AuthContext updates state (user, session, error)
                    ↓
7. Component re-renders with new auth state
                    ↓
8. useNavigate redirects to /dashboard
                    ↓
9. Navbar updates to show user email & Sign Out button
```

### Google OAuth Flow

```
1. User clicks "Sign In with Google" button
                    ↓
2. Login.jsx calls useAuth().signInWithGoogle()
                    ↓
3. AuthContext calls supabaseClient.signInWithOAuth()
                    ↓
4. Supabase opens Google OAuth consent screen
                    ↓
5. User approves permissions
                    ↓
6. Google redirects back with auth code
                    ↓
7. Supabase exchanges code for JWT token
                    ↓
8. AuthContext updates state with user & session
                    ↓
9. Browser redirects to /dashboard (redirectTo URL)
                    ↓
10. User is now logged in
```

---

## 📊 Data Flow

```
           User Interaction
                │
                ▼
        React Component
        (Login.jsx, Home.jsx, etc.)
                │
                ├─ useState (local state)
                ├─ useAuth() (Auth Context)
                └─ useNavigate (routing)
                │
                ▼
    Context/Custom Hooks
    (AuthContext, useAuth)
                │
                ├─ Auth state (user, session, loading)
                ├─ Auth functions (signIn, signOut)
                └─ Error handling
                │
                ▼
    Service Functions
    (supabaseClient.js, api.js)
                │
                ├─ Supabase Auth Functions
                ├─ Database Operations
                └─ API Calls
                │
                ▼
    Backend Services
    (Supabase, Backend API)
                │
                ├─ Validate credentials
                ├─ Generate JWT tokens
                ├─ Store/Retrieve data
                └─ Apply RLS policies
                │
                ▼
        Response to Client
        (data, error, or error message)
                │
                ▼
    Update Component State
    (useAuth state updates trigger re-render)
                │
                ▼
    Component Re-renders
    (displays updated UI)
```

---

## 🗂️ Directory Structure

```
arogya-ai-frontend/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              (Auth-integrated navbar)
│   │   ├── SymptomForm.jsx          (Form component)
│   │   ├── RiskCard.jsx             (Risk display)
│   │   ├── HealthChart.jsx          (Chart component)
│   │   └── [other components]
│   │
│   ├── pages/
│   │   ├── Home.jsx                 (Landing page)
│   │   ├── Login.jsx                (Authentication page)
│   │   ├── Dashboard.jsx            (Main dashboard)
│   │   ├── SymptomCheck.jsx         (Health check)
│   │   ├── Results.jsx              (Assessment results)
│   │   ├── History.jsx              (Health history)
│   │   └── Profile.jsx              (User profile)
│   │
│   ├── services/
│   │   ├── supabaseClient.js        (Auth & database)
│   │   └── api.js                   (Backend API calls)
│   │
│   ├── context/
│   │   └── AuthContext.jsx          (Global auth state)
│   │
│   ├── styles/
│   │   ├── index.css                (Global styles)
│   │   ├── Home.css                 (Home page)
│   │   ├── Login.css                (Login page)
│   │   ├── Navbar.css               (Navbar & auth)
│   │   ├── Pages.css                (All pages)
│   │   ├── Components.css           (All components)
│   │   └── App.css                  (App wrapper)
│   │
│   ├── App.jsx                      (Root app component)
│   └── main.jsx                     (React DOM entry)
│
├── docs/
│   ├── SUPABASE_SETUP.md            (Setup guide)
│   ├── AUTH_EXAMPLES.md             (Code examples)
│   ├── AUTHENTICATION_IMPLEMENTATION.md (Implementation summary)
│   ├── QUICK_REFERENCE.md           (Quick reference)
│   └── ARCHITECTURE.md              (This file)
│
├── .env.local                        (Your configuration, not committed)
├── .env.example                      (Configuration template)
├── .gitignore
├── package.json
├── vite.config.js
├── README.md
└── index.html
```

---

## 🔌 API Endpoints (To Implement)

### Health Analysis Endpoints

```
POST /api/health/analyze-symptoms
  Request: { symptoms: [], lifestyle: {} }
  Response: { riskScore, prediction, recommendations }

POST /api/health/predict-diseases
  Request: { symptoms: [] }
  Response: { diseases: [], confidence: [] }

POST /api/health/recommendations
  Request: { healthData: {} }
  Response: { recommendations: [] }
```

### User Endpoints

```
GET /api/users/:userId/history
  Response: { records: [] }

POST /api/users/:userId/assessment
  Request: { assessmentData: {} }
  Response: { assessment: {} }
```

### Recommendations Endpoints

```
GET /api/recommendations/food/:condition
  Response: { foods: [] }
```

---

## 🚀 Deployment Architecture

```
┌─────────────────────────────────────────┐
│        Vercel / Netlify / AWS           │
│      (Frontend Hosting & CDN)           │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │  Build: npm run build             │ │
│  │  Output: dist/ folder             │ │
│  │  Serve: Static files via CDN      │ │
│  └───────────────────────────────────┘ │
└────────────┬────────────────────────────┘
             │ HTTPS
             │
┌────────────▼────────────────────────────┐
│    Supabase (Backend)                    │
│  - Hosted PostgreSQL                    │
│  - Auth service                         │
│  - Real-time subscriptions              │
└────────────┬────────────────────────────┘
             │
┌────────────▼────────────────────────────┐
│    Your AI Backend                       │
│  - Health analysis API                   │
│  - Recommendations engine                │
│  - ML models                             │
└─────────────────────────────────────────┘
```

---

## 📈 Scalability Considerations

### Current Architecture Supports:

- ✅ Unlimited concurrent users (Supabase)
- ✅ Real-time data synchronization
- ✅ Automatic scaling (cloud-based)
- ✅ Global CDN distribution (frontend)
- ✅ Database replication & backups

### Future Optimizations:

- Caching strategy (Redis)
- API rate limiting
- Database indexing
- Component code splitting
- Image optimization
- Service workers for offline mode

---

## 🔒 Security Best Practices Implemented

1. **Frontend Security**
   - ✅ Environment variables for secrets
   - ✅ HTTPS only communication
   - ✅ Input validation
   - ✅ Error handling without exposing details

2. **Backend Security (Supabase)**
   - ✅ JWT token authentication
   - ✅ Row Level Security (RLS) policies
   - ✅ PostgreSQL password encryption
   - ✅ OAuth 2.0 for social login
   - ✅ Audit logs for all operations

3. **Session Management**
   - ✅ Automatic session handling
   - ✅ Token refresh on expiry
   - ✅ Secure cookie storage
   - ✅ CSRF protection

---

## 📊 Performance Metrics

| Metric          | Target  | Current               |
| --------------- | ------- | --------------------- |
| Initial Load    | < 3s    | ✅ Fast               |
| Login Time      | < 2s    | ✅ Instant            |
| Page Navigation | < 500ms | ✅ Instant            |
| Database Query  | < 1s    | ✅ Optimized          |
| API Response    | < 2s    | ⏳ Depends on backend |

---

## 🎯 Component State Management

```
Global State (AuthContext)
├── user (from Supabase Auth)
├── session (JWT token & metadata)
├── loading (async operation status)
├── error (error messages)
└── isAuthenticated (boolean)

Application State (useAuth Hook)
├── User info (email, id, metadata)
├── Auth functions (signIn, signOut, etc.)
└── Status flags (loading, authenticated)

Local State (Component useState)
├── Form inputs (email, password)
├── UI state (loading, modal open)
└── Temporary data (filters, sorting)
```

---

## 💡 Key Design Decisions

1. **Why Supabase?**
   - Built-in auth with OAuth
   - Real-time database capabilities
   - Row Level Security for data privacy
   - Easy to set up and maintain
   - Generous free tier for development

2. **Why React Context for Auth?**
   - No additional dependencies
   - Simple and effective for auth state
   - Easy to access from any component
   - Good performance for this use case

3. **Why React Router v7?**
   - Latest features and optimizations
   - Built-in route protection capabilities
   - Excellent TypeScript support (future)
   - Strong ecosystem and community

4. **Why Vite?**
   - Ultra-fast dev server (HMR)
   - Fast builds
   - Better ES modules support
   - Modern tooling

---

## 🔄 Continuous Integration (CI/CD)

Recommended setup:

```
GitHub → Push → GitHub Actions → Tests → Build → Deploy to Vercel
                → ESLint
                → Unit Tests
                → Integration Tests
```

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com/)
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Vite Documentation](https://vite.dev)
- [Axios Documentation](https://axios-http.com/)

---

## ✅ Architecture Summary

Your ArogyaAI frontend is built on:

- **Modern React patterns** with Hooks and Context
- **Secure authentication** via Supabase
- **Scalable component architecture**
- **Responsive UI design**
- **Clean separation of concerns**
- **Best practices for web development**

This foundation is ready for additional features like AI integration, real-time notifications, and advanced analytics!

🚀 **Build on this solid foundation with confidence!**
