# 📁 Project Structure Guide

## Complete File Organization

```
bmi-bmr-app/
│
├── 📂 frontend/                         # React Application
│   │
│   ├── 📂 src/
│   │   │
│   │   ├── 📂 config/                   # Configuration files
│   │   │   └── supabaseClient.js        # ✨ Supabase initialization
│   │   │
│   │   ├── 📂 contexts/                 # React Contexts
│   │   │   └── AuthContext.jsx          # ✨ Authentication context
│   │   │
│   │   ├── 📂 services/                 # API Service Layer
│   │   │   ├── calculationService.js    # ✨ BMI/BMR calculations
│   │   │   └── userService.js           # ✨ User profile management
│   │   │
│   │   ├── 📂 components/               # React Components
│   │   │   ├── 📂 Auth/
│   │   │   │   ├── Login.jsx            # ✨ Login/Signup component
│   │   │   │   └── ProtectedRoute.jsx   # Protected route wrapper
│   │   │   │
│   │   │   ├── 📂 Calculator/
│   │   │   │   ├── BMICalculator.jsx    # ✨ Main calculator
│   │   │   │   └── ResultsDisplay.jsx   # Results component
│   │   │   │
│   │   │   ├── 📂 Dashboard/
│   │   │   │   ├── Dashboard.jsx        # User dashboard
│   │   │   │   ├── CalculationHistory.jsx
│   │   │   │   └── ProgressChart.jsx
│   │   │   │
│   │   │   └── 📂 Profile/
│   │   │       ├── UserProfile.jsx
│   │   │       └── Settings.jsx
│   │   │
│   │   ├── 📂 hooks/                    # Custom React Hooks
│   │   │   ├── useCalculations.js
│   │   │   └── useUserProfile.js
│   │   │
│   │   ├── 📂 utils/                    # Utility functions
│   │   │   ├── calculations.js
│   │   │   └── validators.js
│   │   │
│   │   ├── App.jsx                      # Main App component
│   │   ├── main.jsx                     # Entry point
│   │   └── index.css                    # Global styles
│   │
│   ├── 📂 public/                       # Public assets
│   │   ├── favicon.ico
│   │   └── logo.png
│   │
│   ├── .env                             # ✨ Environment variables (local)
│   ├── .env.example                     # ✨ Environment template
│   ├── .gitignore                       # Git ignore rules
│   ├── package.json                     # ✨ Dependencies (updated)
│   ├── package-lock.json
│   ├── vite.config.js                   # Vite configuration
│   ├── tailwind.config.js               # Tailwind CSS config
│   └── README.md                        # Frontend documentation
│
├── 📂 docs/                             # ✨ Documentation
│   ├── README.md                        # ✨ Main documentation
│   ├── MIGRATION_GUIDE.md               # ✨ Quick migration guide
│   ├── SUPABASE_SETUP.md                # ✨ Supabase setup
│   ├── VERCEL_SETUP.md                  # ✨ Vercel deployment
│   └── PROJECT_STRUCTURE.md             # ✨ This file
│
├── 📂 supabase/                         # ✨ Supabase configuration
│   ├── schema.sql                       # ✨ Database schema
│   └── seed.sql                         # Sample data (optional)
│
├── .gitignore                           # Root gitignore
└── README.md                            # ✨ Project README

```

## 🗑️ Files to Delete After Migration

```
❌ backend/                              # DELETE entire folder
   ├── config.php
   ├── calculate.php
   ├── login.php
   ├── register.php
   ├── get-history.php
   └── ...

❌ database/                             # DELETE if exists
   ├── schema.sql
   └── migrations/

❌ .htaccess                             # DELETE if only for PHP
❌ php.ini                               # DELETE if exists
```

## 📦 New Files Added (This Package)

### Core Files
```
✨ frontend/src/config/supabaseClient.js
✨ frontend/src/contexts/AuthContext.jsx
✨ frontend/src/services/calculationService.js
✨ frontend/src/services/userService.js
```

### Components
```
✨ frontend/src/components/Auth/Login.jsx
✨ frontend/src/components/BMICalculator.jsx
```

### Configuration
```
✨ frontend/.env.example
✨ frontend/package.json (updated)
```

### Documentation
```
✨ docs/README.md
✨ docs/MIGRATION_GUIDE.md
✨ docs/SUPABASE_SETUP.md
✨ docs/VERCEL_SETUP.md
✨ docs/PROJECT_STRUCTURE.md
```

### Database
```
✨ supabase/schema.sql
```

## 🔄 File Relationships

### Authentication Flow
```
Login.jsx
    ↓ uses
AuthContext.jsx
    ↓ uses
supabaseClient.js
    ↓ connects to
Supabase Auth
```

### Calculation Flow
```
BMICalculator.jsx
    ↓ uses
calculationService.js
    ↓ uses
supabaseClient.js
    ↓ connects to
Supabase Database
```

### User Profile Flow
```
UserProfile.jsx
    ↓ uses
userService.js
    ↓ uses
supabaseClient.js
    ↓ connects to
Supabase Database
```

## 📋 Installation Order

1. **Create directories:**
   ```bash
   cd frontend
   mkdir -p src/config src/contexts src/services
   ```

2. **Copy configuration files:**
   ```bash
   cp supabaseClient.js src/config/
   cp .env.example .env
   ```

3. **Copy context files:**
   ```bash
   cp AuthContext.jsx src/contexts/
   ```

4. **Copy service files:**
   ```bash
   cp calculationService.js src/services/
   cp userService.js src/services/
   ```

5. **Copy component files:**
   ```bash
   mkdir -p src/components/Auth
   cp Login.jsx src/components/Auth/
   cp BMICalculator.jsx src/components/
   ```

6. **Install dependencies:**
   ```bash
   npm install @supabase/supabase-js
   ```

7. **Update environment variables:**
   ```bash
   # Edit .env with your Supabase credentials
   nano .env
   ```

## 🎯 Integration Points

### In `src/main.jsx`:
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

### In `src/App.jsx`:
```jsx
import { useAuth } from './contexts/AuthContext'
import Login from './components/Auth/Login'
import BMICalculator from './components/BMICalculator'

function App() {
  const { user, loading } = useAuth()
  
  if (loading) return <div>Loading...</div>
  
  return (
    <div className="App">
      {!user ? <Login /> : <BMICalculator />}
    </div>
  )
}
```

## 🔧 Configuration Files

### `.env` (Frontend)
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### `package.json` (Frontend)
```json
{
  "dependencies": {
    "@supabase/supabase-js": "^2.45.4",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.2"
  }
}
```

### `vercel.json` (Root - Optional)
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

## 📊 Database Schema

### Tables in Supabase:

**user_profiles**
- `id` (UUID) - Primary key
- `email` (TEXT) - User email
- `full_name` (TEXT) - User's full name
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

**calculations**
- `id` (UUID) - Primary key
- `user_id` (UUID) - Foreign key to auth.users
- `gender` (TEXT)
- `age` (INTEGER)
- `weight` (DECIMAL)
- `height` (DECIMAL)
- `activity_level` (TEXT)
- `unit_system` (TEXT)
- `bmi` (DECIMAL)
- `bmi_category` (TEXT)
- `bmr` (DECIMAL)
- `tdee` (DECIMAL)
- `goal_type` (TEXT)
- `target_weight` (DECIMAL)
- `calories_goal` (DECIMAL)
- `created_at` (TIMESTAMP)

## 🚀 Deployment Structure

### Development
```
localhost:5173 → Supabase (Development)
```

### Production
```
your-app.vercel.app → Supabase (Production)
```

## 🔐 Security

### Protected Files (Never commit)
```
❌ .env
❌ .env.local
❌ .env.production
```

### Public Files (Safe to commit)
```
✅ .env.example
✅ src/ (all source code)
✅ public/ (assets)
✅ package.json
```

## 📚 Additional Resources

- Frontend: React + Vite
- Database: PostgreSQL (Supabase)
- Auth: Supabase Auth
- Hosting: Vercel
- Styling: Tailwind CSS (if used)

---

## ✅ Verification Checklist

After setting up the structure:

- [ ] All directories created
- [ ] All files copied to correct locations
- [ ] Dependencies installed
- [ ] Environment variables configured
- [ ] AuthContext wrapped around App
- [ ] Imports updated in components
- [ ] Local development works
- [ ] Ready for deployment

---

**Last Updated:** February 2026
**Architecture:** React + Supabase + Vercel
