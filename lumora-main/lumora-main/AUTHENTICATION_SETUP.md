# Lumora Authentication Setup Guide

This guide will help you set up Supabase authentication for your Lumora eco-hub application.

## Prerequisites

- A Supabase project (create one at [supabase.com](https://supabase.com))
- Node.js and npm installed

## Setup Instructions

### 1. Install Dependencies

The required Supabase packages have already been installed:
- `@supabase/supabase-js`
- `@supabase/auth-helpers-react`
- `@supabase/auth-ui-react`
- `@supabase/ssr`

### 2. Configure Environment Variables

1. Create a `.env` file in the root directory of your project
2. Add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 3. Get Your Supabase Credentials

1. Go to your Supabase project dashboard
2. Navigate to **Settings** → **API**
3. Copy the **Project URL** and **anon public** key
4. Paste them in your `.env` file

### 4. Configure Supabase Authentication

1. In your Supabase dashboard, go to **Authentication** → **Settings**
2. Configure the following settings:
   - **Site URL**: `http://localhost:5173` (for development)
   - **Redirect URLs**: Add `http://localhost:5173/login` and `http://localhost:5173/signup`
3. Enable **Email confirmations** if you want users to verify their email

### 5. Start the Development Server

```bash
npm run dev
```

## Features Implemented

### Authentication System
- ✅ Email/password login and signup
- ✅ Protected routes (dashboard, green-zones, shop, news)
- ✅ Authentication context with user state management
- ✅ Automatic redirect to login for unauthenticated users
- ✅ User logout functionality

### UI Components
- ✅ Sci-fi themed login and signup pages
- ✅ Responsive design with Tailwind CSS
- ✅ Loading states and error handling
- ✅ Password visibility toggle
- ✅ User dropdown menu in navigation

### Navigation
- ✅ Navigation bar only shows when user is authenticated
- ✅ User profile dropdown with logout option
- ✅ Conditional login/logout buttons

## File Structure

```
src/
├── contexts/
│   └── AuthContext.tsx          # Authentication context
├── components/
│   ├── Navigation.tsx           # Updated with auth features
│   └── ProtectedRoute.tsx       # Route protection component
├── lib/
│   └── supabaseClient.ts        # Supabase client configuration
├── pages/
│   └── auth/
│       ├── Login.tsx            # Login page
│       └── Signup.tsx           # Signup page
└── App.tsx                      # Updated with auth routes
```

## Usage

1. **Login**: Navigate to `/login` or click the login button
2. **Signup**: Navigate to `/signup` or click the signup link on the login page
3. **Protected Routes**: Access `/dashboard`, `/green-zones`, `/shop`, `/news` (requires authentication)
4. **Logout**: Click the user dropdown in the navigation and select "Sign Out"

## Security Features

- Environment variables for sensitive data
- Protected routes with automatic redirects
- Session management with Supabase
- Email verification support
- Password validation

## Troubleshooting

### Common Issues

1. **Environment variables not loading**: Make sure your `.env` file is in the root directory and starts with `VITE_`
2. **Authentication not working**: Verify your Supabase URL and anon key are correct
3. **Redirect issues**: Check your Supabase authentication settings for correct redirect URLs

### Development vs Production

- **Development**: Use `http://localhost:5173` as your site URL
- **Production**: Update your Supabase site URL and redirect URLs to your production domain

## Next Steps

1. Add user profile management
2. Implement password reset functionality
3. Add social authentication (Google, GitHub, etc.)
4. Create user roles and permissions
5. Add email templates for verification

## Support

If you encounter any issues, check the Supabase documentation or create an issue in your project repository. 