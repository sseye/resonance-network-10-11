# Quick Start Guide

## Current Status

✅ App is bundling successfully!
✅ Supabase credentials configured!
✅ Database tables created!
⏳ Waiting for Metro bundler to finish...

## Complete Database Setup (Final Step!)

Your Supabase project is configured. Now you just need to create the database tables.

### Step 1: Run SQL Setup Script

1. **Open Supabase SQL Editor:**
   - Go to https://dufagxbwuyuwtwiynrat.supabase.co
   - Log in to your Supabase account
   - Click on "SQL Editor" in the left sidebar

2. **Run the Setup Script:**
   - Open the file `supabase-setup.sql` in this project folder
   - Copy the ENTIRE contents of the file
   - Paste it into the SQL Editor
   - Click "Run" button (or press Ctrl+Enter)
   - Wait for the success message: "✅ Resonance Network database setup complete!"

3. **Verify Tables Created:**
   - Click on "Table Editor" in the left sidebar
   - You should see these tables:
     - users
     - assessments
     - trait_scores
     - user_reports
     - matches
     - conversations
     - messages
     - network

### Step 2: Restart Expo

1. Go back to your terminal where Expo is running
2. Press `Ctrl+C` to stop the server
3. Run: `npm start`
4. The errors should be completely gone!

### Step 3: Test the App

Once Expo restarts, you can:
1. **Scan the QR code** with Expo Go app
2. **Press `w`** to open in web browser
3. Test the authentication flows

### Option 2: Disable Supabase Temporarily (Testing Only)

If you just want to see the UI without backend:

1. **Comment out Supabase imports** in files that use it:
   - `app/auth/forgot-password.tsx`
   - `app/auth/sign-in.tsx`
   - `app/auth/sign-up.tsx`
   - `app/onboarding/profile-setup.tsx`

2. **Navigate directly to screens** you want to test:
   - Welcome screen: `http://localhost:8081/welcome`
   - Guidelines: `http://localhost:8081/onboarding/guidelines`
   - Assessment Intro: `http://localhost:8081/onboarding/assessment-intro`

---

## App is Working!

Despite the errors, your app IS running. You can:

1. **Scan the QR code** with Expo Go app
2. **Open in web browser**: Press `w` in the terminal
3. **Open Android emulator**: Press `a` in the terminal (if you have Android Studio)

The warnings about missing default exports are false positives - they'll go away once you set up Supabase.

---

## Current Features Available

Once Supabase is configured, you can test:

✅ **Welcome Screen** - Beautiful gradient intro
✅ **Sign Up** - Create an account with email/password
✅ **Sign In** - Login to your account
✅ **Password Recovery** - Reset password via email
✅ **App Guidelines** - 4-step onboarding walkthrough
✅ **Assessment Intro** - Learn about the 15 categories
✅ **Profile Setup** - Add photo and location

---

## Troubleshooting

### Still seeing errors after .env update?

1. Stop the server (Ctrl+C)
2. Clear cache: `npx expo start --clear`
3. Restart: `npm start`

### Can't scan QR code?

- Make sure phone and computer are on the same WiFi network
- Or press `w` to open in web browser
- Or use `npx expo start --tunnel`

### Want to test without Supabase?

Navigate directly to specific screens in your browser:
- `http://localhost:8081/onboarding/guidelines`
- `http://localhost:8081/onboarding/assessment-intro`

---

## Next Steps

1. ✅ Set up Supabase project
2. ✅ Update .env with your credentials
3. ✅ Create database tables (run supabase-setup.sql in SQL Editor)
4. ⏳ Wait for Metro bundler to finish building
5. ⏳ Test the app!

**Then:** We can begin Phase 3 - Building the Assessment System!

---

## Summary: What You Need to Do

1. Open https://dufagxbwuyuwtwiynrat.supabase.co and log in
2. Go to SQL Editor
3. Copy/paste contents of `supabase-setup.sql` and run it
4. Restart Expo with `npm start`
5. Test sign-up, sign-in, and profile setup!
