# 🚀 Vercel Deployment Guide for BMI/BMR App

This guide will walk you through deploying your React frontend to Vercel with Supabase integration.

## 📋 Prerequisites

- Completed Supabase setup (see SUPABASE_SETUP.md)
- Your Supabase URL and anon key
- Git repository with your code
- A Vercel account (free tier available)

---

## Step 1: Prepare Your React Project

### 1.1 Install Dependencies

Navigate to your `frontend` folder and install Supabase client:

```bash
cd frontend
npm install @supabase/supabase-js
```

### 1.2 Add Environment Variables

Create a `.env` file in your `frontend` directory:

```bash
# .env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**Important:** 
- Replace with your actual Supabase credentials
- Never commit `.env` to git
- Add `.env` to your `.gitignore`

### 1.3 Update Your .gitignore

Make sure your `.gitignore` includes:

```
# .gitignore
node_modules/
dist/
.env
.env.local
.env.production
```

### 1.4 Add Supabase Configuration

1. Copy the `supabaseClient.js` file to `frontend/src/config/`
2. Copy the `AuthContext.jsx` file to `frontend/src/contexts/`
3. Copy the `calculationService.js` file to `frontend/src/services/`

Your structure should look like:

```
frontend/
├── src/
│   ├── config/
│   │   └── supabaseClient.js
│   ├── contexts/
│   │   └── AuthContext.jsx
│   ├── services/
│   │   └── calculationService.js
│   ├── components/
│   │   └── BMICalculator.jsx (example)
│   └── App.jsx
├── .env
├── .gitignore
├── package.json
└── vite.config.js
```

### 1.5 Update Your Main App File

Wrap your app with the AuthProvider in `src/main.jsx` or `src/App.jsx`:

```jsx
// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { AuthProvider } from './contexts/AuthContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>,
)
```

---

## Step 2: Initialize Git Repository (if not already)

```bash
# In your frontend directory
git init
git add .
git commit -m "Initial commit with Supabase integration"
```

### Push to GitHub

```bash
# Create a new repository on GitHub, then:
git remote add origin https://github.com/your-username/bmi-bmr-app.git
git branch -M main
git push -u origin main
```

---

## Step 3: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. Go to [https://vercel.com](https://vercel.com)
2. Click **"Sign Up"** or **"Log In"**
3. Choose **"Continue with GitHub"** (recommended)
4. Click **"Add New Project"**
5. Import your repository:
   - Find your `bmi-bmr-app` repository
   - Click **"Import"**

6. Configure Project:
   ```
   Framework Preset: Vite
   Root Directory: ./frontend (if your code is in a subdirectory)
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

7. **Add Environment Variables:**
   - Click **"Environment Variables"**
   - Add the following:
     ```
     Name: VITE_SUPABASE_URL
     Value: https://your-project.supabase.co
     
     Name: VITE_SUPABASE_ANON_KEY
     Value: your-anon-key-here
     ```
   - Select **All** environments (Production, Preview, Development)

8. Click **"Deploy"**
9. Wait 2-3 minutes for the build to complete
10. Your app will be live at: `https://your-app.vercel.app` 🎉

### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (from your frontend directory)
vercel

# Follow the prompts:
# Set up and deploy? Yes
# Which scope? Your username/org
# Link to existing project? No
# What's your project's name? bmi-bmr-app
# In which directory is your code located? ./
# Want to modify settings? Yes

# Configure:
# Build Command: npm run build
# Output Directory: dist
# Development Command: npm run dev

# Add environment variables when prompted
```

---

## Step 4: Configure Supabase for Production

### 4.1 Update Supabase Site URL

1. Go to your Supabase dashboard
2. Navigate to **Authentication > URL Configuration**
3. Update **Site URL** to your Vercel URL:
   ```
   https://your-app.vercel.app
   ```

### 4.2 Add Redirect URLs

Add your Vercel domain to **Redirect URLs**:
```
https://your-app.vercel.app/**
https://your-app.vercel.app/auth/callback
```

### 4.3 Update OAuth Providers (if using Google)

If you enabled Google OAuth:
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Select your project
3. Go to **APIs & Services > Credentials**
4. Edit your OAuth 2.0 Client
5. Add to **Authorized redirect URIs**:
   ```
   https://your-project-ref.supabase.co/auth/v1/callback
   ```

---

## Step 5: Test Your Deployment

1. Visit your Vercel URL: `https://your-app.vercel.app`
2. Test the following:
   - ✅ BMI/BMR calculation works
   - ✅ Sign up creates a new user
   - ✅ Login works correctly
   - ✅ Calculations are saved to database
   - ✅ User can view calculation history
   - ✅ Sign out works

---

## Step 6: Set Up Automatic Deployments

Vercel automatically deploys on every push to `main` branch.

### For Development/Staging:

1. Create a new branch:
   ```bash
   git checkout -b development
   git push origin development
   ```

2. Vercel will create a preview deployment for this branch
3. Each commit to this branch gets its own preview URL

### Environment-Specific Variables:

In Vercel dashboard:
- **Production**: Only visible in production deployments
- **Preview**: Visible in preview deployments (pull requests)
- **Development**: Visible in local development with `vercel dev`

---

## Step 7: Custom Domain (Optional)

### Add Custom Domain:

1. In Vercel dashboard, go to your project
2. Click **"Settings"** > **"Domains"**
3. Enter your domain name (e.g., `mybmiapp.com`)
4. Follow DNS configuration instructions
5. Update Supabase Site URL to use custom domain

---

## 🔧 Vercel Configuration File (Optional)

Create `vercel.json` in your project root for advanced configuration:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

---

## 📊 Monitoring & Analytics

### Vercel Analytics (Optional):

1. Go to **Analytics** tab in Vercel dashboard
2. Click **"Enable Analytics"**
3. Add to your app:
   ```bash
   npm install @vercel/analytics
   ```
   
4. In your `main.jsx`:
   ```jsx
   import { Analytics } from '@vercel/analytics/react';
   
   // Add <Analytics /> component
   <React.StrictMode>
     <AuthProvider>
       <App />
       <Analytics />
     </AuthProvider>
   </React.StrictMode>
   ```

---

## 🆘 Troubleshooting

### Build fails with "MODULE_NOT_FOUND"
```bash
# Make sure all dependencies are in package.json
npm install
git add package.json package-lock.json
git commit -m "Update dependencies"
git push
```

### Environment variables not working
- Check they're prefixed with `VITE_` (for Vite)
- Ensure they're set in Vercel dashboard
- Redeploy after adding new variables

### 404 errors on page refresh
- Add rewrites in `vercel.json` (see configuration above)
- This ensures SPA routing works correctly

### CORS errors
- Check Supabase URL is correct
- Verify anon key is correct
- Check browser console for specific errors

### Authentication redirect issues
- Verify Site URL in Supabase matches your Vercel URL
- Check redirect URLs are configured correctly
- Clear cookies and try again

---

## 🎯 Performance Optimization

### 1. Enable Vercel Speed Insights:
```bash
npm install @vercel/speed-insights
```

### 2. Optimize Images:
Use Vercel Image Optimization by importing from `next/image` or use `<img>` with proper attributes.

### 3. Add Loading States:
Show loading spinners during calculations and data fetches.

### 4. Implement Code Splitting:
Use React.lazy() for route-based code splitting.

---

## 🔐 Security Best Practices

- ✅ Never commit `.env` files
- ✅ Use environment variables for all secrets
- ✅ Enable HTTPS only (Vercel does this automatically)
- ✅ Implement rate limiting in Supabase
- ✅ Keep dependencies updated
- ✅ Use Supabase RLS policies
- ✅ Sanitize user inputs

---

## 🚀 Post-Deployment Checklist

- [ ] App is accessible at Vercel URL
- [ ] All features work in production
- [ ] Environment variables are set correctly
- [ ] Supabase Site URL is updated
- [ ] OAuth redirect URLs are configured
- [ ] Custom domain is set up (if applicable)
- [ ] Analytics are enabled
- [ ] Error tracking is set up (e.g., Sentry)
- [ ] Performance is optimized
- [ ] Security headers are configured

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Documentation](https://vitejs.dev/guide/)
- [Supabase + Vercel Guide](https://supabase.com/docs/guides/hosting/vercel)
- [React Best Practices](https://react.dev/learn)

---

## 🎉 Success!

Your BMI/BMR app is now live with:
- ✅ React Frontend on Vercel
- ✅ Supabase Database & Auth
- ✅ Automatic deployments
- ✅ Production-ready configuration

**Your Stack:**
```
React Frontend (Vercel) → Supabase (Database + Auth)
```

Users can now:
- Calculate BMI/BMR
- Create accounts
- Save calculation history
- Track their progress over time

Enjoy your fully deployed app! 🚀
