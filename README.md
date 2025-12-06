# Domain Renewal Manager

A cross-platform React Native mobile app for managing domain and hosting renewals across multiple providers (Hostinger and Namecheap).

## Features

- 🔐 **Secure Authentication** - Email/password auth via Supabase
- 📊 **Dashboard** - Color-coded urgency indicators (red/yellow/green) for domains and hosting
- 🔑 **API Key Management** - Securely store and manage provider API keys with encryption
- 📧 **Invoice Generation** - Create and email invoices to clients
- 🔔 **Push Notifications** - Alerts for domains expiring in 7 and 3 days
- 💾 **Offline Support** - Cached domain data for offline access
- 🎨 **Clean UI** - Material Design with react-native-paper
- 🔒 **Row-Level Security** - Supabase RLS for data privacy

## Tech Stack

- **Frontend**: React Native (Expo)
- **Backend**: Supabase (PostgreSQL + Edge Functions)
- **UI Framework**: React Native Paper (Material Design)
- **Navigation**: React Navigation
- **State Management**: React Context
- **Authentication**: Supabase Auth
- **Storage**: Supabase PostgreSQL with RLS

## Project Structure

```
domain-renewal-manager/
├── src/
│   ├── components/         # Reusable UI components
│   ├── contexts/          # React contexts (Auth)
│   ├── navigation/        # Navigation configuration
│   ├── screens/           # Screen components
│   │   ├── AuthScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   ├── TeamScreen.tsx
│   │   └── InvoiceScreen.tsx
│   ├── services/          # API services
│   │   ├── domainService.ts
│   │   ├── apiKeyService.ts
│   │   └── invoiceService.ts
│   ├── types/             # TypeScript type definitions
│   ├── utils/             # Utility functions
│   │   ├── helpers.ts
│   │   └── encryption.ts
│   └── config/            # Configuration files
│       └── supabase.ts
├── supabase/
│   ├── schema.sql         # Database schema
│   └── functions/         # Edge Functions
│       ├── sync-domains/
│       ├── send-notifications/
│       └── send-invoice/
├── App.tsx                # Root component
├── package.json
└── README.md
```

## Setup Instructions

### 1. Prerequisites

- Node.js 18+ and npm
- Expo CLI: `npm install -g expo-cli`
- Supabase account (free tier)
- Hostinger and/or Namecheap API keys

### 2. Clone and Install

```bash
cd /home/guru/guru/app/domain-renewal-manager
npm install
```

### 3. Supabase Setup

#### A. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note your project URL and anon key

#### B. Setup Database

1. In Supabase Dashboard, go to SQL Editor
2. Copy and run the contents of `supabase/schema.sql`
3. This creates all tables, RLS policies, and indexes

#### C. Deploy Edge Functions

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref your-project-ref

# Deploy Edge Functions
supabase functions deploy sync-domains
supabase functions deploy send-notifications
supabase functions deploy send-invoice
```

#### D. Set Environment Variables for Edge Functions

In Supabase Dashboard → Project Settings → Edge Functions → Secrets:

```
ENCRYPTION_KEY=your-generated-encryption-key
FCM_SERVER_KEY=your-fcm-server-key (optional)
EMAIL_API_KEY=your-email-service-api-key (optional)
```

### 4. App Configuration

Create a `.env` file in the root directory:

```bash
cp .env.sample .env
```

Edit `.env` with your values:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
EXPO_PUBLIC_ENCRYPTION_KEY=your-encryption-key-here
```

**Generate Encryption Key:**

```bash
openssl rand -base64 32
```

### 5. Run the App

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run on web
npm run web
```

## API Integration

### Hostinger API

1. Get your API key from [Hostinger API Dashboard](https://www.hostinger.com/cpanel-login)
2. Add the key in Settings → API Keys
3. The app will sync domains automatically

**API Documentation**: [Hostinger API Docs](https://www.hostinger.com/api-docs)

### Namecheap API

1. Enable API access in your Namecheap account
2. Get your API key and username
3. Add the key in Settings → API Keys

**API Documentation**: [Namecheap API Docs](https://www.namecheap.com/support/api/intro/)

**Note**: Namecheap API requires whitelisting your IP address and returns XML responses.

## Usage Guide

### 1. Authentication

- Sign up with email and password
- Sign in to access the dashboard

### 2. Add API Keys

1. Go to Settings tab
2. Tap "Add API Key"
3. Select provider (Hostinger or Namecheap)
4. Enter your API key
5. Tap Save

### 3. Sync Domains

- Pull down on Dashboard to refresh
- Domains will sync automatically from your providers
- Color coding:
  - 🔴 Red: < 7 days until expiry
  - 🟡 Yellow: 7-30 days until expiry
  - 🟢 Green: > 30 days until expiry

### 4. Create Invoices

1. From Dashboard, tap on a domain/hosting card
2. Tap "Invoice" action
3. Fill in client details and amount
4. Tap "Create & Send Invoice"

## Push Notifications Setup

### Firebase Cloud Messaging (FCM)

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Add Android/iOS apps to your Firebase project
3. Download `google-services.json` (Android) or `GoogleService-Info.plist` (iOS)
4. Install Firebase: `expo install expo-notifications @react-native-firebase/app`
5. Configure FCM in `app.json`:

```json
{
  "expo": {
    "android": {
      "googleServicesFile": "./google-services.json"
    },
    "ios": {
      "googleServicesFile": "./GoogleService-Info.plist"
    }
  }
}
```

### Schedule Notifications

Set up a cron job (using Supabase Cron or external service) to call the `send-notifications` Edge Function daily:

```bash
# Using curl (can be scheduled with cron)
curl -X POST https://your-project.supabase.co/functions/v1/send-notifications \
  -H "Authorization: Bearer YOUR_SUPABASE_ANON_KEY"
```

## Deployment

### Build for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

### Google Play Store Submission

1. Create a Google Play Developer account ($25 one-time fee)
2. Build signed APK/AAB: `eas build --platform android`
3. Create app listing in Play Console
4. Upload APK/AAB
5. Fill in store listing details
6. Submit for review

**Required Assets**:
- App icon (512x512px)
- Feature graphic (1024x500px)
- Screenshots (at least 2)
- Privacy policy URL
- App description

### Apple App Store Submission

1. Enroll in Apple Developer Program ($99/year)
2. Build iOS app: `eas build --platform ios`
3. Create app in App Store Connect
4. Upload build using Xcode or Transporter
5. Fill in app metadata
6. Submit for review

**Required Assets**:
- App icon (1024x1024px)
- Screenshots for all device sizes
- Privacy policy URL
- App description

## Security Considerations

### API Key Encryption

- API keys are encrypted client-side before storage
- Uses XOR cipher with base64 encoding (basic encryption)
- **Production recommendation**: Implement server-side encryption with AES-256

### Row-Level Security (RLS)

- All database tables have RLS enabled
- Users can only access their own data
- API keys are never exposed to unauthorized users

### Best Practices

1. Never commit `.env` file to version control
2. Rotate API keys regularly
3. Use strong passwords for authentication
4. Enable 2FA on Supabase account
5. Monitor Edge Function logs for suspicious activity

## Troubleshooting

### Common Issues

**1. Supabase connection error**
- Verify `.env` file has correct URL and key
- Check internet connection
- Ensure Supabase project is not paused

**2. API sync not working**
- Verify API keys are correct in Settings
- Check provider API status
- Review Edge Function logs in Supabase

**3. Push notifications not working**
- Verify FCM setup
- Check notification permissions on device
- Test with Expo push notification tool

**4. Build errors**
- Clear cache: `npm start -- --clear`
- Delete `node_modules` and reinstall
- Update Expo SDK: `expo upgrade`

### Debug Mode

```bash
# View logs
npx react-native log-android
npx react-native log-ios

# Clear Expo cache
expo start -c
```

## Development Workflow

### Local Development

```bash
# Start development server
npm start

# Run linter
npm run lint

# Type check
npx tsc --noEmit
```

### Testing Edge Functions Locally

```bash
# Start Supabase locally
supabase start

# Test Edge Function
supabase functions serve sync-domains --no-verify-jwt
```

## Contributing

This is a private project. For questions or issues, contact the development team.

## License

Proprietary - All rights reserved

## Support

For technical support or questions:
- Email: support@yourcompany.com
- Documentation: [Link to docs]

---

**Built with ❤️ using React Native and Supabase**
