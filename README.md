# BMI & BMR Calculator 🏃‍♂️

A complete, production-ready health tracking application with BMI and BMR calculations, user authentication, and progress tracking.

![React](https://img.shields.io/badge/React-18.3-blue)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38bdf8)
![Vite](https://img.shields.io/badge/Vite-5.3-646cff)

## 🌟 Features

### For Users
- **BMI Calculator** - Calculate Body Mass Index with metric/imperial units
- **BMR Calculator** - Calculate Basal Metabolic Rate
- **TDEE Calculation** - Get Total Daily Energy Expenditure based on activity level
- **Calorie Goals** - Personalized recommendations for weight loss/gain/maintenance
- **Progress Tracking** - Save and track your calculations over time
- **Dashboard** - View your health metrics and history
- **User Profiles** - Manage your account and view statistics

### Technical Features
- 🔐 Secure authentication (Email + OAuth)
- 📊 Real-time data synchronization
- 🎨 Responsive, modern UI
- 🚀 Fast performance with Vite
- 🔒 Row-level security (RLS)
- 📱 Mobile-friendly design
- ♿ Accessibility-first approach

## 🏗️ Architecture

```
┌─────────────────────┐
│   React Frontend    │
│   (Tailwind CSS)    │
│   Hosted on Vercel  │
└──────────┬──────────┘
           │
           │ HTTPS / REST API
           │
┌──────────▼──────────┐
│     Supabase        │
│                     │
│  ┌──────────────┐   │
│  │  PostgreSQL  │   │
│  │   Database   │   │
│  └──────────────┘   │
│                     │
│  ┌──────────────┐   │
│  │     Auth     │   │
│  │   (Email +   │   │
│  │    OAuth)    │   │
│  └──────────────┘   │
└─────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn
- Supabase account (free tier available)
- Vercel account (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/bmi-bmr-calculator.git
   cd bmi-bmr-calculator
   ```

2. **Setup Supabase**
   - Follow `SETUP.md` Step 1
   - Run `backend-supabase/supabase-schema.sql` in Supabase SQL Editor
   - Get your API keys

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   # Edit .env with your Supabase credentials
   npm run dev
   ```

4. **Open browser**
   ```
   http://localhost:5173
   ```

**Full setup guide**: See `SETUP.md`

## 📁 Project Structure

```
bmi-bmr-complete/
│
├── frontend/                          # React Application
│   ├── src/
│   │   ├── components/               # React components
│   │   ├── pages/                    # Page components
│   │   ├── contexts/                 # React contexts
│   │   ├── services/                 # API services
│   │   ├── config/                   # Configuration
│   │   └── assets/                   # Static assets
│   ├── .env.example                  # Environment template
│   ├── package.json                  # Dependencies
│   └── vite.config.js               # Vite config
│
├── backend-supabase/                 # Database
│   └── supabase-schema.sql          # Database schema
│
├── documentation/                    # Guides
│   ├── MIGRATION_GUIDE.md
│   ├── SUPABASE_SETUP.md
│   ├── VERCEL_SETUP.md
│   └── PROJECT_STRUCTURE.md
│
├── SETUP.md                          # Setup guide
└── README.md                         # This file
```

## 🛠️ Tech Stack

### Frontend
- **React 18.3** - UI library
- **Vite 5.3** - Build tool
- **React Router 6** - Routing
- **Tailwind CSS 3.4** - Styling
- **Supabase JS Client** - Backend integration

### Backend
- **Supabase** - Backend as a Service
  - PostgreSQL database
  - Authentication
  - Row Level Security
  - Auto-generated REST API

### Hosting
- **Vercel** - Frontend hosting
- **Supabase** - Database hosting

## 📊 Database Schema

### Tables

**user_profiles**
- User information
- Auto-created on signup
- Linked to auth.users

**calculations**
- BMI/BMR calculation history
- User-specific data
- Automatic timestamps

See `backend-supabase/supabase-schema.sql` for complete schema.

## 🔐 Authentication

Supports multiple authentication methods:
- ✅ Email/Password
- ✅ Google OAuth (optional)
- ✅ Email verification
- ✅ Password reset

All managed by Supabase Auth.

## 🎨 UI Components

### Pages
- **HomePage** - Landing page with features
- **CalculatorPage** - BMI/BMR calculator
- **DashboardPage** - User dashboard
- **ProfilePage** - User settings
- **LoginPage** - Authentication

### Components
- **Layout** - Navigation and footer
- **BMICalculator** - Main calculator
- **Login** - Auth component

## 📱 Responsive Design

Fully responsive across devices:
- 📱 Mobile (320px+)
- 💻 Tablet (768px+)
- 🖥️ Desktop (1024px+)

## 🧪 Testing

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Deployment

### Automatic Deployment
- Push to GitHub
- Vercel auto-deploys from main branch
- Preview deployments for pull requests

### Manual Deployment
```bash
# Build
npm run build

# Deploy to Vercel
vercel --prod
```

See `documentation/VERCEL_SETUP.md` for details.

## 📈 Features Roadmap

- [ ] Weight tracking charts
- [ ] Meal planning integration
- [ ] Exercise tracking
- [ ] Progress photos
- [ ] Social sharing
- [ ] Mobile app (React Native)
- [ ] Nutritionist recommendations
- [ ] Multi-language support

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [React](https://react.dev)
- Backend by [Supabase](https://supabase.com)
- Hosted on [Vercel](https://vercel.com)
- Styled with [Tailwind CSS](https://tailwindcss.com)

## 📞 Support

- 📧 Email: your-email@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/your-username/bmi-bmr-calculator/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/your-username/bmi-bmr-calculator/discussions)

## 🎯 Getting Help

1. Check `SETUP.md` for setup issues
2. Read documentation in `documentation/`
3. Search existing issues
4. Create new issue if needed

---

**Made with ❤️ for better health tracking**

⭐ Star this repo if you find it helpful!
