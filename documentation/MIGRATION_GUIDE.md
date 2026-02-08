# 🚀 Quick Start - Migration Guide

This guide shows you how to quickly migrate from PHP/MySQL to Supabase + Vercel.

## 📁 Files Provided

| File | Purpose | Location |
|------|---------|----------|
| `supabase-schema.sql` | Database schema | Run in Supabase SQL Editor |
| `supabaseClient.js` | Supabase configuration | `frontend/src/config/` |
| `AuthContext.jsx` | Authentication context | `frontend/src/contexts/` |
| `calculationService.js` | API service layer | `frontend/src/services/` |
| `BMICalculator.jsx` | Example component | `frontend/src/components/` |
| `package.json` | Dependencies | `frontend/` |
| `.env.example` | Environment template | `frontend/` |

---

## ⚡ Quick Migration Steps

### 1️⃣ Set Up Supabase (10 minutes)

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Run `supabase-schema.sql` in SQL Editor
4. Copy your Project URL and anon key from Settings > API

**Detailed instructions:** See `SUPABASE_SETUP.md`

---

### 2️⃣ Update Your React App (15 minutes)

```bash
# In your frontend directory

# Install Supabase
npm install @supabase/supabase-js

# Create folder structure
mkdir -p src/config src/contexts src/services

# Copy provided files to appropriate locations
# - supabaseClient.js → src/config/
# - AuthContext.jsx → src/contexts/
# - calculationService.js → src/services/
# - BMICalculator.jsx → src/components/ (example)
```

Create `.env` file:
```bash
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Update `src/main.jsx`:
```jsx
import { AuthProvider } from './contexts/AuthContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>,
)
```

---

### 3️⃣ Replace Backend Calls (20 minutes)

**OLD (PHP/MySQL):**
```javascript
// Old fetch to PHP backend
fetch('/backend/calculate.php', {
  method: 'POST',
  body: JSON.stringify(data)
})
```

**NEW (Supabase):**
```javascript
// New Supabase service
import { saveCalculation } from '../services/calculationService';

const { data, error } = await saveCalculation(formData);
```

### Common Replacements:

| Old PHP Endpoint | New Supabase Function |
|-----------------|----------------------|
| `/backend/calculate.php` | `saveCalculation()` |
| `/backend/get-history.php` | `getUserCalculations()` |
| `/backend/login.php` | `signIn()` from AuthContext |
| `/backend/register.php` | `signUp()` from AuthContext |
| `/backend/logout.php` | `signOut()` from AuthContext |

---

### 4️⃣ Update Your Components

**Example: Replace old calculation logic**

```jsx
// OLD
const handleCalculate = async (formData) => {
  const response = await fetch('/backend/calculate.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  const result = await response.json();
  setResults(result);
};

// NEW
import { saveCalculation } from '../services/calculationService';

const handleCalculate = async (formData) => {
  const { data, error } = await saveCalculation(formData);
  if (error) {
    console.error('Error:', error);
  } else {
    setResults(data);
  }
};
```

**Example: Replace authentication**

```jsx
// OLD
const handleLogin = async (email, password) => {
  const response = await fetch('/backend/login.php', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  const result = await response.json();
  localStorage.setItem('token', result.token);
};

// NEW
import { useAuth } from '../contexts/AuthContext';

const { signIn } = useAuth();

const handleLogin = async (email, password) => {
  const { data, error } = await signIn(email, password);
  if (error) {
    console.error('Login error:', error);
  }
  // Session is automatically managed by Supabase
};
```

---

### 5️⃣ Test Locally (5 minutes)

```bash
# Make sure .env is set up
# Start development server
npm run dev

# Test:
# ✅ Signup works
# ✅ Login works
# ✅ Calculations save
# ✅ History displays
# ✅ Logout works
```

---

### 6️⃣ Deploy to Vercel (10 minutes)

1. Push code to GitHub:
```bash
git add .
git commit -m "Migrate to Supabase"
git push
```

2. Connect to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repo
   - Add environment variables
   - Deploy

**Detailed instructions:** See `VERCEL_SETUP.md`

---

## 🗂️ What to Delete (Backend Cleanup)

Once migration is verified working, you can delete:

```
❌ /backend/ (entire folder)
   - calculate.php
   - login.php
   - register.php
   - config.php
   - etc.

❌ /database/ (if you have SQL files)
   - schema.sql
   - migrations/

❌ Any PHP configuration files
   - .htaccess (if only for PHP)
   - php.ini
```

Keep your `/frontend/` folder - that's your React app!

---

## 📊 Architecture Comparison

### BEFORE (PHP/MySQL):
```
React Frontend → PHP Backend → MySQL Database
     ↓              ↓              ↓
   (port 3000)  (port 80)    (port 3306)
```

### AFTER (Supabase):
```
React Frontend → Supabase (Database + Auth + API)
     ↓                    ↓
   Vercel           (Managed Backend)
```

**Benefits:**
- ✅ No server management
- ✅ Automatic scaling
- ✅ Built-in authentication
- ✅ Real-time capabilities (optional)
- ✅ Row-level security
- ✅ Automatic backups
- ✅ Free tier available

---

## 🔄 Data Migration (Optional)

If you want to migrate existing user data from MySQL:

### Export from MySQL:
```sql
-- Export users
SELECT email, created_at FROM users;

-- Export calculations
SELECT user_email, gender, age, weight, height, 
       activity_level, bmi, bmr, created_at 
FROM calculations;
```

### Import to Supabase:
1. Save exports as CSV
2. Go to Supabase Table Editor
3. Use "Insert" → "Import from CSV"
4. Map columns accordingly

**Note:** You'll need to rehash passwords - send password reset emails to users.

---

## 🎓 Learning Resources

### Understanding Supabase:
- [Supabase Quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/reactjs)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Authentication](https://supabase.com/docs/guides/auth)

### Vercel Deployment:
- [Vercel Deployment](https://vercel.com/docs/deployments/overview)
- [Environment Variables](https://vercel.com/docs/environment-variables)

---

## 🆘 Common Issues & Solutions

### "MODULE_NOT_FOUND: @supabase/supabase-js"
```bash
npm install @supabase/supabase-js
```

### "Invalid API key"
- Check `.env` file has correct `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Restart dev server after changing `.env`

### "Row violates row-level security policy"
- Make sure user is authenticated
- Check RLS policies in Supabase dashboard
- Verify `user_id` matches authenticated user

### Calculations not saving
- Check browser console for errors
- Verify Supabase credentials
- Check database table structure matches schema

### Build fails on Vercel
- Make sure all dependencies are in `package.json`
- Check build command is `npm run build`
- Verify environment variables are set in Vercel

---

## ✅ Migration Checklist

- [ ] Supabase project created
- [ ] Database schema executed
- [ ] Supabase client configured in React
- [ ] AuthContext integrated
- [ ] All backend calls replaced with Supabase services
- [ ] Local testing successful
- [ ] Code pushed to GitHub
- [ ] Deployed to Vercel
- [ ] Production testing successful
- [ ] Old backend removed
- [ ] DNS updated (if using custom domain)

---

## 🎉 You're Done!

Your app is now running on a modern, serverless stack:
- **Frontend**: React on Vercel
- **Backend**: Supabase (Postgres + Auth)
- **No PHP/MySQL to manage!**

**Next steps:**
- Monitor usage in Supabase dashboard
- Set up error tracking (Sentry)
- Add analytics (Vercel Analytics)
- Implement additional features (real-time, storage, etc.)

Need help? Check the detailed guides:
- `SUPABASE_SETUP.md` - Complete Supabase configuration
- `VERCEL_SETUP.md` - Complete Vercel deployment guide
