# Quick Start Guide

Get the Domain Renewal Manager app running in under 10 minutes!

## Prerequisites Checklist

- [ ] Node.js 18+ installed
- [ ] npm or yarn installed
- [ ] Expo CLI installed (`npm install -g expo-cli`)
- [ ] Supabase account created
- [ ] Smartphone with Expo Go app (for testing)

## Step 1: Environment Setup (2 minutes)

1. **Create `.env` file:**
   ```bash
   cd /home/guru/guru/app/domain-renewal-manager
   cp .env.sample .env
   ```

2. **Edit `.env` with your credentials:**
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   EXPO_PUBLIC_ENCRYPTION_KEY=$(openssl rand -base64 32)
   ```

   Get Supabase credentials from: Dashboard → Settings → API

## Step 2: Supabase Setup (3 minutes)

1. **Create Supabase project** at [supabase.com](https://supabase.com)

2. **Run database schema:**
   - Go to SQL Editor in Supabase Dashboard
   - Copy contents of `supabase/schema.sql`
   - Paste and click "Run"

3. **Deploy Edge Functions** (optional for MVP):
   ```bash
   npm install -g supabase
   supabase login
   supabase link --project-ref your-project-ref
   supabase functions deploy sync-domains
   supabase functions deploy send-notifications
   supabase functions deploy send-invoice
   ```

## Step 3: Run the App (2 minutes)

1. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Start Expo:**
   ```bash
   npm start
   ```

3. **Open on device:**
   - Scan QR code with Expo Go app (Android)
   - Or scan with Camera app (iOS)
   - Or press 'a' for Android emulator
   - Or press 'i' for iOS simulator (macOS only)

## Step 4: Test the App (3 minutes)

1. **Sign Up:**
   - Open app
   - Enter email and password
   - Tap "Sign Up"

2. **Add API Key** (optional - use test mode):
   - Go to Settings tab
   - Tap "Add API Key"
   - Select "Hostinger" or "Namecheap"
   - Enter test key: `test_key_12345`
   - Tap "Save"

3. **View Dashboard:**
   - Go to Dashboard tab
   - Pull down to refresh
   - See color-coded domain cards

## Troubleshooting

### "Cannot connect to Supabase"
- Check `.env` file has correct URL and anon key
- Verify Supabase project is not paused
- Check internet connection

### "Database error"
- Ensure `schema.sql` was run in Supabase SQL Editor
- Check RLS policies are enabled

### App won't start
- Clear cache: `npm start -- --clear`
- Delete `node_modules`: `rm -rf node_modules && npm install`
- Check Node version: `node --version` (should be 18+)

## Next Steps

- [ ] Read full [README.md](./README.md) for detailed setup
- [ ] Review [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for backend config
- [ ] Check [LAUNCH_GUIDE.md](./LAUNCH_GUIDE.md) for app store submission
- [ ] Add real Hostinger/Namecheap API keys in Settings
- [ ] Configure push notifications (optional)
- [ ] Set up scheduled cron jobs for auto-sync

## Development Commands

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on web
npm run web

# Clear cache
npm start -- --clear

# Build for production
eas build --platform android
eas build --platform ios
```

## Folder Structure Reference

```
src/
├── screens/           # UI screens
│   ├── AuthScreen.tsx
│   ├── DashboardScreen.tsx
│   ├── SettingsScreen.tsx
│   └── InvoiceScreen.tsx
├── services/          # API services
├── contexts/          # React contexts
├── navigation/        # Navigation setup
├── types/             # TypeScript types
└── utils/             # Helper functions

supabase/
├── schema.sql         # Database schema
└── functions/         # Edge Functions
```

## Key Files

- `App.tsx` - Root component
- `.env` - Environment variables (create from `.env.sample`)
- `supabase/schema.sql` - Database schema
- `app.json` - Expo configuration
- `eas.json` - Build configuration

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [Supabase Documentation](https://supabase.com/docs)
- [React Native Paper](https://callstack.github.io/react-native-paper/)
- [React Navigation](https://reactnavigation.org/)

## Support

For issues or questions:
1. Check troubleshooting section above
2. Review full documentation in README.md
3. Check Supabase logs in Dashboard
4. Contact development team

---

**You're all set!** 🚀 Start building and managing your domain renewals!
