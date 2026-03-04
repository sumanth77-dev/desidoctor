# Supabase Authentication Setup Guide for ArogyaAI

## Overview

ArogyaAI uses Supabase for authentication, database, and real-time features. This guide will walk you through setting up authentication with Supabase for your React application.

## Step 1: Create Supabase Account

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Sign Up" and create an account
3. Verify your email

## Step 2: Create a New Project

1. After logging in, click "New project"
2. Fill in the details:
   - **Project name**: `arogya-ai` (or your preferred name)
   - **Password**: Create a strong database password (save this!)
   - **Region**: Choose the region closest to your users
3. Click "Create new project" and wait for it to be created (2-3 minutes)

## Step 3: Configure Authentication

### Enable Email Authentication

1. In your Supabase dashboard, go to **Authentication** → **Providers**
2. Enable **Email** (should be enabled by default)
3. Configure settings:
   - **Confirm email**: Toggle ON (recommended)
   - **Mailer templates**: Keep defaults or customize

### Enable Google OAuth

1. In **Authentication** → **Providers**, find **Google**
2. Click to expand and toggle it ON
3. You need to set up Google OAuth credentials:

#### Getting Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project:
   - Click the project dropdown at the top
   - Click "NEW PROJECT"
   - Name it "ArogyaAI"
   - Click "CREATE"

3. Enable Google+ API:
   - Search for "Google+ API" in the search bar
   - Click on it and press "ENABLE"

4. Create OAuth 2.0 Credentials:
   - Go to **Credentials** (left sidebar)
   - Click "Create Credentials" → "OAuth 2.0 Client ID"
   - If prompted, configure the OAuth consent screen first:
     - User type: External
     - App name: ArogyaAI
     - User support email: your-email@example.com
     - Developer contact: your-email@example.com
     - Save and continue through all steps

5. After consent screen is configured:
   - Click "Create Credentials" → "OAuth 2.0 Client ID" again
   - Application type: Web application
   - Name: "ArogyaAI Frontend"
   - Authorized JavaScript origins: Add these:
     - `http://localhost:5173`
     - `http://localhost:5174`
     - Your production domain (when deploying)
   - Authorized redirect URIs: Add these:
     - `http://localhost:5173/auth/callback` (or your actual callback URL)
     - `https://your-project-ref.supabase.co/auth/v1/callback`
   - Click CREATE

6. Copy the **Client ID** and **Client Secret**

7. Go back to Supabase:
   - Paste the **Client ID** into the Google provider's Client ID field
   - Paste the **Client Secret** into the Client Secret field
   - Click "Save"

## Step 4: Get Your Supabase Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. You'll see:
   - **Project URL** - Copy this as `VITE_SUPABASE_URL`
   - **Project API Keys** section:
     - **anon public** key - Copy this as `VITE_SUPABASE_ANON_KEY`

⚠️ **Important**: Never expose the `service_role` key in the frontend!

## Step 5: Configure Environment Variables

1. In your project root, open `.env.local`
2. Fill in your Supabase credentials:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api

# Application Configuration
VITE_APP_NAME=ArogyaAI
VITE_APP_VERSION=1.0.0
```

3. **DO NOT** commit `.env.local` to git (it's already in `.gitignore`)

## Step 6: Test Authentication

1. Start your development server:

```bash
npm run dev
```

2. Open `http://localhost:5173/login`

3. Test Email Authentication:
   - Create a new account with email/password
   - (If email confirmation is enabled, confirm your email)
   - Try logging in

4. Test Google OAuth:
   - Click "Sign In with Google"
   - Complete the OAuth flow
   - You should be redirected back to your dashboard

## Step 7: Create Database Tables (Optional)

For storing health records and user profiles, create these tables in Supabase:

### Users Profile Table

In Supabase SQL Editor, run:

```sql
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  age INTEGER,
  gender TEXT,
  phone TEXT,
  medical_history TEXT,
  allergies TEXT,
  medications TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Create policy: Users can only see their own profile
CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON user_profiles
  FOR UPDATE USING (auth.uid() = id);
```

### Health Records Table

```sql
CREATE TABLE health_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  symptoms TEXT,
  severity TEXT,
  assessment_result JSONB,
  risk_score NUMERIC,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS
ALTER TABLE health_records ENABLE ROW LEVEL SECURITY;

-- Create policy: Users can only see their own records
CREATE POLICY "Users can view own records" ON health_records
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own records" ON health_records
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own records" ON health_records
  FOR UPDATE USING (auth.uid() = user_id);
```

## File Structure

Your authentication setup includes:

```
src/
├── services/
│   └── supabaseClient.js        # Supabase client initialization
├── context/
│   └── AuthContext.jsx          # Auth state management
├── pages/
│   └── Login.jsx                # Login page with email & Google OAuth
├── components/
│   └── Navbar.jsx               # Updated with auth status
└── styles/
    └── Login.css                # Login page styling
```

## Available Functions

### From AuthContext (useAuth hook):

```javascript
const {
  user, // Current user object or null
  session, // Current session object or null
  loading, // Loading state (true while checking auth)
  error, // Error message if any
  isAuthenticated, // Boolean: true if user is logged in
  signUp, // Function: (email, password) => Promise
  signIn, // Function: (email, password) => Promise
  signInWithGoogle, // Function: () => Promise
  signOut, // Function: () => Promise
  updatePassword, // Function: (newPassword) => Promise
  resetPassword, // Function: (email) => Promise
} = useAuth();
```

## Troubleshooting

### "Supabase credentials are not configured"

- Check that `.env.local` exists in your project root
- Verify `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are filled in
- Restart your dev server after updating env variables

### Google OAuth Not Working

- Verify redirect URIs are correct in Google Console
- Check that Google provider is enabled in Supabase
- Ensure Client ID and Secret are correct in Supabase settings

### "User already registered"

- The email already has an account
- Try logging in instead of signing up
- Or use a different email address

### Email Confirmation Not Arriving

- Check spam/junk folder
- In Supabase settings, verify email is configured
- For testing, you can disable email confirmation: Disable "Confirm email" in provider settings

## Security Best Practices

1. ✅ **Never commit `.env.local`** - Use `.env.example` as template
2. ✅ **Always use HTTPS in production**
3. ✅ **Enable Row Level Security (RLS)** on all database tables
4. ✅ **Use service role key only on backend** - Never expose in frontend
5. ✅ **Validate user input** on both client and server
6. ✅ **Keep passwords strong** - Enforce minimum requirements
7. ✅ **Implement rate limiting** for login attempts
8. ✅ **Use CSRF tokens** for form submissions

## Next Steps

1. After setting up authentication, implement protected routes
2. Create user profile pages
3. Store health data in database
4. Implement email notifications
5. Add two-factor authentication

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Authentication Docs](https://supabase.com/docs/guides/auth)
- [React Router Documentation](https://reactrouter.com/)
- [Security Best Practices](https://supabase.com/docs/guides/auth/overview)

## Support

- Supabase Discord: [https://discord.supabase.com](https://discord.supabase.com)
- GitHub Issues: Create issues in your repository
- Supabase Support: [https://supabase.com/support](https://supabase.com/support)
