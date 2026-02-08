# 🚀 Complete Setup Guide - BMI/BMR Calculator

This is your complete, ready-to-deploy BMI/BMR Calculator with Supabase backend and Vercel frontend.

## 📦 What You Have

```
bmi-bmr-complete/
├── frontend/                    # Complete React application
├── backend-supabase/            # Database schema
└── documentation/               # Detailed guides
```

## ⚡ Quick Setup (30 Minutes)

### Step 1: Setup Supabase (10 minutes)

1. **Create Supabase Account**
   - Go to https://supabase.com
   - Click "Start your project"
   - Create new organization
   - Create new project:
     - Name: `bmi-bmr-app`
     - Database password: (create and save this!)
     - Region: Choose closest to your users
     - Click "Create new project"
     - Wait 2-3 minutes

2. **Run Database Schema**
   - Go to **SQL Editor** in left sidebar
   - Click "New query"
   - Open `backend-supabase/supabase-schema.sql`
   - Copy entire contents
   - Paste into SQL Editor
   - Click "Run" (or Ctrl/Cmd + Enter)
   - You should see: "Success. No rows returned"

3. **Get API Keys**
   - Go to **Settings** → **API**
   - Copy these two values:
     ```
     Project URL: https://xxxxx.supabase.co
     anon/public key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
     ```
   - Keep these safe - you'll need them next!

4. **Configure Authentication**
   - Go to **Authentication** → **Providers**
   - Make sure **Email** is enabled
   - Optional: Enable **Google OAuth** (recommended)
     - Follow Google OAuth setup in `documentation/SUPABASE_SETUP.md`

### Step 2: Setup Frontend (10 minutes)

1. **Navigate to frontend folder**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example file
   cp .env.example .env
   
   # Edit .env and add your Supabase credentials
   nano .env  # or use any text editor
   ```

   Your `.env` should look like:
   ```env
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Go to http://localhost:5173
   - You should see the BMI/BMR Calculator homepage!

6. **Test the application**
   - Sign up for a new account
   - Login with your credentials
   - Calculate your BMI/BMR
   - Check if data is saved in Dashboard

### Step 3: Deploy to Vercel (10 minutes)

1. **Prepare for deployment**
   ```bash
   # Initialize git (if not already)
   git init
   
   # Add all files
   git add .
   
   # Commit
   git commit -m "Initial commit - BMI/BMR Calculator"
   ```

2. **Push to GitHub**
   ```bash
   # Create a new repository on GitHub first, then:
   git remote add origin https://github.com/your-username/bmi-bmr-app.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy on Vercel**
   - Go to https://vercel.com
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure:
     ```
     Framework Preset: Vite
     Root Directory: ./frontend
     Build Command: npm run build
     Output Directory: dist
     ```
   - Add Environment Variables:
     ```
     VITE_SUPABASE_URL = https://xxxxx.supabase.co
     VITE_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
     ```
   - Click "Deploy"
   - Wait 2-3 minutes

4. **Update Supabase URLs**
   - Go to Supabase Dashboard
   - **Authentication** → **URL Configuration**
   - Update **Site URL** to your Vercel URL:
     ```
     https://your-app.vercel.app
     ```
   - Add to **Redirect URLs**:
     ```
     https://your-app.vercel.app/**
     https://your-app.vercel.app/auth/callback
     ```

5. **Test production**
   - Visit your Vercel URL
   - Test signup, login, and calculations
   - Everything should work!

## 🎯 What's Included

### Frontend Features
- ✅ Homepage with feature showcase
- ✅ BMI/BMR Calculator
- ✅ User Authentication (Email + Google OAuth)
- ✅ User Dashboard with calculation history
- ✅ Profile page with statistics
- ✅ Responsive design with Tailwind CSS
- ✅ Protected routes
- ✅ Clean, professional UI

### Backend (Supabase)
- ✅ PostgreSQL database
- ✅ Row-level security (RLS)
- ✅ User authentication
- ✅ Automatic user profile creation
- ✅ Calculation history tracking
- ✅ Anonymous calculations supported

### File Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   └── Login.jsx              # Login/Signup component
│   │   ├── Calculator/
│   │   │   └── BMICalculator.jsx      # Main calculator
│   │   └── Layout/
│   │       └── Layout.jsx             # Navigation & footer
│   ├── pages/
│   │   ├── HomePage.jsx               # Landing page
│   │   ├── LoginPage.jsx              # Login page
│   │   ├── CalculatorPage.jsx         # Calculator page
│   │   ├── DashboardPage.jsx          # User dashboard
│   │   └── ProfilePage.jsx            # User profile
│   ├── contexts/
│   │   └── AuthContext.jsx            # Auth state management
│   ├── services/
│   │   ├── calculationService.js      # BMI/BMR API
│   │   └── userService.js             # User API
│   ├── config/
│   │   └── supabaseClient.js          # Supabase config
│   ├── assets/
│   │   └── css/
│   │       └── index.css              # Tailwind + custom styles
│   ├── App.jsx                        # Main app with routing
│   └── main.jsx                       # Entry point
├── .env                               # Environment variables (create this)
├── .env.example                       # Environment template
├── package.json                       # Dependencies
├── vite.config.js                     # Vite configuration
├── tailwind.config.js                 # Tailwind config
└── index.html                         # HTML template
```

## 🧪 Testing Checklist

### Local Testing
- [ ] `npm run dev` starts without errors
- [ ] Homepage loads correctly
- [ ] Can navigate to Calculator page
- [ ] Can create new account
- [ ] Can login with credentials
- [ ] Calculator saves results
- [ ] Dashboard shows calculation history
- [ ] Profile page displays correctly
- [ ] Can logout successfully

### Production Testing
- [ ] Vercel deployment successful
- [ ] Production site loads
- [ ] All features work in production
- [ ] Authentication works
- [ ] Data persists correctly

## 📚 Documentation

Detailed guides available in `documentation/`:
- `MIGRATION_GUIDE.md` - Quick migration reference
- `SUPABASE_SETUP.md` - Detailed Supabase setup
- `VERCEL_SETUP.md` - Complete deployment guide
- `PROJECT_STRUCTURE.md` - File organization

## 🔧 Configuration Files

### package.json
All dependencies are already configured:
- React 18.3
- Supabase JS Client 2.45
- React Router DOM 6.26
- Tailwind CSS 3.4
- Vite 5.3

### Tailwind CSS
Pre-configured with:
- Custom color scheme
- Responsive design
- Utility classes
- Custom components

### Vite
Optimized for:
- Fast development
- Hot module replacement
- Production builds

## 🎨 Customization

### Change Colors
Edit `frontend/tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Change these values
        500: '#0ea5e9',
        600: '#0284c7',
        // ...
      }
    }
  }
}
```

### Add Your Logo
Replace logo in:
- `frontend/public/` folder
- Update `frontend/src/components/Layout/Layout.jsx`

### Modify Calculations
Edit formulas in:
- `frontend/src/services/calculationService.js`

## 🆘 Troubleshooting

### "MODULE_NOT_FOUND" errors
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Environment variables not working
- Make sure `.env` file exists in `frontend/` folder
- Variables must start with `VITE_`
- Restart dev server after changing `.env`

### Database connection errors
- Check Supabase URL is correct
- Verify anon key is correct
- Check RLS policies in Supabase dashboard

### Build fails
- Check all imports are correct
- Ensure no TypeScript errors (even in .jsx files)
- Verify all dependencies in package.json

## 🚀 Production Checklist

Before going live:
- [ ] Environment variables set in Vercel
- [ ] Supabase Site URL updated
- [ ] Redirect URLs configured
- [ ] Email confirmations enabled (optional)
- [ ] Google OAuth configured (optional)
- [ ] Custom domain configured (optional)
- [ ] Analytics added (optional)
- [ ] Error tracking setup (optional)

## 💡 Next Steps

After basic setup:
1. Add more features (weight tracking charts, meal planning, etc.)
2. Implement email notifications
3. Add social sharing
4. Create mobile app version
5. Add premium features

## 📞 Support

- **Supabase Issues**: https://github.com/supabase/supabase/discussions
- **Vercel Issues**: https://vercel.com/support
- **React Questions**: https://react.dev/community

## 🎉 You're All Set!

Your BMI/BMR Calculator is now running with:
- Modern React frontend
- Supabase PostgreSQL database
- User authentication
- Cloud hosting on Vercel
- No server management needed!

**Architecture:**
```
React Frontend (Vercel) → Supabase (Database + Auth)
```

Enjoy your new health tracking application! 🚀
