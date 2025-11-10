# Setup Instructions for Resonance Network

## Issue: PowerShell Execution Policy

You're encountering a PowerShell execution policy error that blocks npm commands.

## Quick Fix Options

### Option 1: Use Command Prompt (Recommended)

1. Open **Command Prompt** (not PowerShell)
2. Navigate to the project:
   ```cmd
   cd "c:\Users\simon\OneDrive\Documents\RESONANCE NETWORK\rn-tw-shadcn-starter"
   ```
3. Run:
   ```cmd
   npm start
   ```

### Option 2: Use the Batch File

Double-click the `start-expo.bat` file in the project folder.

### Option 3: Fix PowerShell Execution Policy

**Run PowerShell as Administrator**, then:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then you can use PowerShell normally:
```powershell
npm start
```

### Option 4: Bypass for Single Command

In your current PowerShell window:
```powershell
powershell -ExecutionPolicy Bypass -Command "npm start"
```

---

## Installing Missing Expo Package

The error shows `expo` module is not installed. Here's how to fix it:

### Using Command Prompt:
1. Open Command Prompt
2. Navigate to project folder
3. Run:
   ```cmd
   npm install
   ```

### Using PowerShell (after fixing execution policy):
```powershell
npm install
```

This will install all dependencies including the `expo` package.

---

## Complete Setup Steps

1. **Install all dependencies:**
   ```cmd
   npm install
   ```

2. **Set up environment variables:**
   - Copy `.env.example` to `.env`
   - Add your Supabase credentials:
     ```
     EXPO_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
     EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
     ```

3. **Start the development server:**
   ```cmd
   npm start
   ```
   Or double-click `start-expo.bat`

4. **Scan QR code with Expo Go app** on your phone

---

## Troubleshooting

### Port Already in Use

If you see "Port 8081 is being used":

```cmd
npx expo start --port 8082
```

### Metro Bundler Stuck

If Metro gets stuck on "Waiting on localhost":

1. Kill all Node processes:
   ```cmd
   taskkill /F /IM node.exe
   ```

2. Clear Metro cache:
   ```cmd
   npx expo start --clear
   ```

### OneDrive Sync Issues

Metro Bundler can be slow in OneDrive folders. Consider:
- Moving project to `C:\dev\resonance-network`
- Or excluding `node_modules` from OneDrive sync

---

## Running on Different Platforms

### Web
```cmd
npm run web
```

### Android
```cmd
npm run android
```
(Requires Android Studio and emulator)

### iOS
```cmd
npm run ios
```
(Requires macOS with Xcode)

---

## What Happens After npm start

1. Metro Bundler starts
2. QR code appears in terminal
3. Open Expo Go app on your phone
4. Scan the QR code
5. App loads on your device

---

## Current Project Status

✅ Phase 1: Foundation complete
✅ Phase 2: Authentication & Onboarding complete
⏳ Phase 3: Assessment System (next)

The app is ready to run! You should see:
- Welcome screen with gradient
- Sign in/Sign up flows
- Onboarding experience
- Profile setup

---

## Need Help?

- **Expo Docs:** https://docs.expo.dev/
- **Supabase Docs:** https://supabase.com/docs
- **Project Roadmap:** See `ROADMAP.md`
- **Project Context:** See `claude.md`
