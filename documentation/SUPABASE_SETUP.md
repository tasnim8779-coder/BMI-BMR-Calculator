# 🚀 Supabase Setup Guide for BMI/BMR App

This guide will walk you through setting up Supabase as your backend database and authentication provider.

## 📋 Prerequisites

- A Supabase account (free tier available)
- Your existing React frontend code

---

## Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click **"Start your project"** or **"Sign In"**
3. Create a new organization (if you haven't already)
4. Click **"New Project"**
5. Fill in the details:
   - **Project Name**: `bmi-bmr-app` (or your preferred name)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your users
   - **Pricing Plan**: Start with Free tier
6. Click **"Create new project"**
7. Wait 2-3 minutes for the project to be provisioned

---

## Step 2: Setup Database Schema

1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **"New query"**
3. Copy and paste the entire contents of `supabase-schema.sql` file
4. Click **"Run"** (or press Ctrl/Cmd + Enter)
5. You should see: "Success. No rows returned"

This creates:
- ✅ `user_profiles` table
- ✅ `calculations` table
- ✅ Row Level Security policies
- ✅ Automatic triggers for user creation

---

## Step 3: Configure Authentication

### Enable Email Authentication

1. Go to **Authentication > Providers** (left sidebar)
2. Find **Email** provider
3. Make sure it's **enabled**
4. Configure settings:
   - ✅ Enable email confirmations (recommended)
   - ✅ Enable email change confirmations
   - Set **Site URL**: `http://localhost:5173` (for development)

### Optional: Enable Google OAuth (Recommended)

1. Go to **Authentication > Providers**
2. Find **Google** provider
3. Click **Enable**
4. You'll need Google OAuth credentials:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project or select existing
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized redirect URI: 
     ```
     https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback
     ```
   - Copy **Client ID** and **Client Secret** to Supabase
5. Click **Save**

---

## Step 4: Get API Keys

1. Go to **Project Settings** (gear icon in left sidebar)
2. Click **API** section
3. You'll see two important values:

   **Project URL:**
   ```
   https://xyzcompany.supabase.co
   ```

   **anon/public key:** (starts with `eyJhbG...`)
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

4. **IMPORTANT**: Keep these safe! You'll need them for your React app

---

## Step 5: Configure Row Level Security (RLS)

The SQL script already set up RLS, but let's verify:

1. Go to **Database > Tables** (left sidebar)
2. Click on `calculations` table
3. Go to **Policies** tab
4. You should see these policies:
   - ✅ Users can view their own calculations
   - ✅ Users can insert their own calculations
   - ✅ Users can update their own calculations
   - ✅ Users can delete their own calculations
   - ✅ Anonymous users can insert calculations

If any are missing, you can add them manually or re-run the SQL schema.

---

## Step 6: Test Database Connection

1. Go to **Table Editor** (left sidebar)
2. You should see two tables:
   - `user_profiles`
   - `calculations`
3. Click on `calculations`
4. Try manually inserting a test record (click **Insert row**)
5. Fill in sample data:
   ```
   gender: male
   age: 30
   weight: 75
   height: 175
   activity_level: moderate
   unit_system: metric
   bmi: 24.5
   bmi_category: Normal weight
   bmr: 1700
   tdee: 2635
   ```
6. Click **Save**

If successful, your database is ready! 🎉

---

## Step 7: Optional - Storage Setup (for profile pictures)

If you want users to upload profile pictures:

1. Go to **Storage** (left sidebar)
2. Click **Create bucket**
3. Name it: `avatars`
4. Make it **Public** (or configure RLS later)
5. Click **Create bucket**

---

## 🔐 Security Checklist

Before going to production:

- [ ] Database password is strong and saved securely
- [ ] RLS policies are enabled on all tables
- [ ] Email confirmations are enabled
- [ ] Site URL is updated to production domain
- [ ] API keys are stored in environment variables (never committed to git)
- [ ] Google OAuth redirect URLs are updated for production

---

## 📊 Monitoring & Logs

- **Database**: Check query performance in **Database > Logs**
- **Auth**: Monitor sign-ups/logins in **Authentication > Users**
- **API**: View API usage in **Project Settings > Usage**

---

## 🆘 Troubleshooting

### "relation does not exist" error
- Make sure you ran the SQL schema script completely
- Check **Table Editor** to confirm tables were created

### "JWT expired" or authentication errors
- Clear your browser cookies/localStorage
- Check that anon key is correct in your .env file

### RLS policy errors ("new row violates row-level security policy")
- Verify user is authenticated (check `supabase.auth.getUser()`)
- Check that RLS policies match your data structure

### Can't insert data
- Check RLS policies are set correctly
- Make sure `user_id` matches authenticated user's ID
- For anonymous users, ensure `user_id` is `NULL`

---

## 🎯 Next Steps

Your Supabase backend is now ready! 

Proceed to **VERCEL_SETUP.md** to deploy your React frontend.

---

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase JS Client Docs](https://supabase.com/docs/reference/javascript/introduction)
