/\*\*

- ==================================================
- AROGYA AI - AUTHENTICATION USAGE EXAMPLES
- ==================================================
-
- This file contains examples of how to use Supabase
- authentication functions in your React components.
-
- Import statements needed in your components:
- - import { useAuth } from '../context/AuthContext';
- - import { supabase } from '../services/supabaseClient';
- - import _ as authFunctions from '../services/supabaseClient';
    _/

// ==================================================
// EXAMPLE 1: Using AuthContext Hook (Recommended)
// ==================================================

/\*\*

- Use this approach in any React component for easy access to auth state
  \*/
  function ExampleComponent1() {
  // Import this hook
  const { user, session, loading, isAuthenticated, signIn, signOut } = useAuth();

const handleLogin = async () => {
const { data, error } = await signIn('user@example.com', 'password123');
if (error) {
console.error('Login failed:', error.message);
} else {
console.log('Login successful:', data);
}
};

const handleLogout = async () => {
const { error } = await signOut();
if (error) {
console.error('Logout failed:', error.message);
} else {
console.log('User logged out successfully');
}
};

if (loading) return <div>Loading...</div>;

return (
<div>
{isAuthenticated ? (
<>
<p>Welcome, {user?.email}</p>
<button onClick={handleLogout}>Sign Out</button>
</>
) : (
<button onClick={handleLogin}>Sign In</button>
)}
</div>
);
}

// ==================================================
// EXAMPLE 2: Email/Password Login
// ==================================================

/\*\*

- Complete login form implementation
  \*/
  function LoginExample() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

const handleSubmit = async (e) => {
e.preventDefault();
setError('');

    const { error } = await signIn(email, password);
    if (error) {
      setError(error.message);
    } else {
      // Handle successful login (redirect, etc.)
      console.log('Login successful');
    }

};

return (
<form onSubmit={handleSubmit}>
{error && <div className="error">{error}</div>}
<input
type="email"
value={email}
onChange={(e) => setEmail(e.target.value)}
placeholder="Email"
/>
<input
type="password"
value={password}
onChange={(e) => setPassword(e.target.value)}
placeholder="Password"
/>
<button type="submit">Login</button>
</form>
);
}

// ==================================================
// EXAMPLE 3: Google OAuth Login
// ==================================================

/\*\*

- Google OAuth implementation
  \*/
  async function handleGoogleLogin() {
  const { signInWithGoogle } = useAuth();
  const { error } = await signInWithGoogle();

if (error) {
console.error('Google login failed:', error.message);
} else {
console.log('Google login initiated');
// Supabase will handle the OAuth flow and redirect
}
}

// ==================================================
// EXAMPLE 4: Get Current User
// ==================================================

/\*\*

- Retrieve the currently logged-in user
  \*/
  async function getCurrentUserExample() {
  // Method 1: Using useAuth hook (in components)
  const { user } = useAuth();
  console.log('Current user:', user);
  console.log('User ID:', user?.id);
  console.log('User Email:', user?.email);

// Method 2: Using service function (outside components or in effects)
const { getCurrentUser } = require('../services/supabaseClient');
const currentUser = await getCurrentUser();
console.log('Current user:', currentUser);
}

// ==================================================
// EXAMPLE 5: Sign Up New User
// ==================================================

/\*\*

- Register a new user
  \*/
  async function signUpExample(email, password) {
  const { data, error } = await supabase.auth.signUp({
  email,
  password,
  });

if (error) {
console.error('Signup failed:', error.message);
} else {
console.log('User registered successfully');
console.log('User data:', data);
// User will receive confirmation email
}
}

// ==================================================
// EXAMPLE 6: Password Reset
// ==================================================

/\*\*

- Send password reset email to user
  \*/
  async function resetPasswordExample(email) {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
  redirectTo: `${window.location.origin}/reset-password`,
  });

if (error) {
console.error('Password reset failed:', error.message);
} else {
console.log('Password reset email sent');
}
}

// ==================================================
// EXAMPLE 7: Update Password
// ==================================================

/\*\*

- Update password for currently logged-in user
  \*/
  async function updatePasswordExample(newPassword) {
  const { data, error } = await supabase.auth.updateUser({
  password: newPassword,
  });

if (error) {
console.error('Password update failed:', error.message);
} else {
console.log('Password updated successfully');
}
}

// ==================================================
// EXAMPLE 8: Listen to Auth State Changes
// ==================================================

/\*\*

- Subscribe to authentication state changes
  \*/
  import { useEffect } from 'react';

function AuthStateListenerExample() {
useEffect(() => {
// Subscribe to auth changes
const { data } = supabase.auth.onAuthStateChange((event, session) => {
console.log('Auth event:', event);
console.log('Session:', session);

      if (event === 'SIGNED_IN') {
        console.log('User signed in:', session?.user?.email);
      } else if (event === 'SIGNED_OUT') {
        console.log('User signed out');
      }
    });

    // Cleanup subscription
    return () => {
      if (data && data.subscription) {
        data.subscription.unsubscribe();
      }
    };

}, []);

return <div>Auth state listener active</div>;
}

// ==================================================
// EXAMPLE 9: Protected Route Component
// ==================================================

/\*\*

- Route that requires authentication
  \*/
  import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
const { user, loading, isAuthenticated } = useAuth();

if (loading) {
return <div>Loading...</div>;
}

if (!isAuthenticated) {
return <Navigate to="/login" replace />;
}

return children;
}

// Usage:
// <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

// ==================================================
// EXAMPLE 10: Complete Login Page Component
// ==================================================

/\*\*

- Full-featured login page with error handling
  \*/
  function CompleteLoginPage() {
  const navigate = useNavigate();
  const { signIn, signInWithGoogle } = useAuth();

const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);

const handleEmailLogin = async (e) => {
e.preventDefault();
setError('');
setLoading(true);

    try {
      const { error } = await signIn(email, password);
      if (error) {
        setError(error.message);
      } else {
        navigate('/dashboard');
      }
    } finally {
      setLoading(false);
    }

};

const handleGoogleLogin = async () => {
setError('');
setLoading(true);

    try {
      const { error } = await signInWithGoogle();
      if (error) {
        setError(error.message);
      }
      // Google OAuth handles its own redirect
    } finally {
      setLoading(false);
    }

};

return (
<div className="login-page">
<div className="login-card">
<h1>ArogyaAI Login</h1>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleEmailLogin}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            disabled={loading}
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            disabled={loading}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <button onClick={handleGoogleLogin} disabled={loading}>
          Sign In with Google
        </button>
      </div>
    </div>

);
}

// ==================================================
// ENVIRONMENT VARIABLES REQUIRED
// ==================================================

/\*\*

- Add these to your .env.local file:
-
- VITE_SUPABASE_URL=https://your-project-ref.supabase.co
- VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
- VITE_API_BASE_URL=http://localhost:3000/api
-
- Get these values from:
- 1.  Go to https://app.supabase.com
- 2.  Select your project
- 3.  Go to Settings → API
- 4.  Copy the Project URL and Anon Key
      \*/

// ==================================================
// TESTING AUTHENTICATION
// ==================================================

/\*\*

- Test authentication flow:
-
- 1.  Start your application:
- npm run dev
-
- 2.  Navigate to /login page
-
- 3.  Test Email Login:
- - Enter your test email (create account first if needed)
- - Enter your password
- - Submit form
-
- 4.  Test Google Login:
- - Click "Continue with Google" button
- - Complete OAuth flow
-
- 5.  Check:
- - You should be redirected to /dashboard
- - Navbar should show your email and Sign Out button
- - You can access protected pages
-
- 6.  Test Sign Out:
- - Click Sign Out button in navbar
- - Should redirect to home page
- - Login link should reappear
    \*/

export {
ExampleComponent1,
LoginExample,
handleGoogleLogin,
getCurrentUserExample,
signUpExample,
resetPasswordExample,
updatePasswordExample,
AuthStateListenerExample,
ProtectedRoute,
CompleteLoginPage,
};
