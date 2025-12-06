# App Store Launch Preparation Guide

## Pre-Launch Checklist

### General Requirements

- [ ] App is fully tested on both iOS and Android
- [ ] All features are working as expected
- [ ] No critical bugs or crashes
- [ ] Privacy policy created and hosted
- [ ] Terms of service created (optional but recommended)
- [ ] Support email/website set up
- [ ] App icon designed (1024x1024px)
- [ ] Screenshots prepared for all required device sizes
- [ ] App description written
- [ ] Keywords researched for ASO (App Store Optimization)

---

## Google Play Store Submission

### 1. Prerequisites

- Google Play Developer account ($25 one-time registration)
- Signed release build (AAB format preferred)
- All required assets and metadata

### 2. Build Release APK/AAB

```bash
# Install EAS CLI if not already installed
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build for Android (AAB)
eas build --platform android --profile production

# Download the build when complete
```

### 3. Create App Listing

1. Go to [Google Play Console](https://play.google.com/console)
2. Click "Create app"
3. Fill in basic details:
   - App name: **Domain Renewal Manager**
   - Default language: English (US)
   - App or game: App
   - Free or paid: Free (or Paid if applicable)
   - Declarations: Check all applicable boxes

### 4. Store Listing

#### App Details
- **App name**: Domain Renewal Manager
- **Short description** (80 chars max):
  ```
  Manage domain & hosting renewals for Hostinger and Namecheap with ease
  ```

- **Full description** (4000 chars max):
  ```
  Domain Renewal Manager helps you track and manage domain and hosting 
  renewals across multiple providers. Never miss a renewal deadline again!

  KEY FEATURES:
  
  ✓ Track Domains & Hosting
  Monitor expiration dates for all your domains and hosting services from 
  Hostinger and Namecheap in one place.
  
  ✓ Color-Coded Urgency
  Visual indicators help you prioritize: Red (< 7 days), Yellow (7-30 days), 
  Green (> 30 days).
  
  ✓ Push Notifications
  Get alerts 7 and 3 days before expiration so you never miss a renewal.
  
  ✓ Invoice Generation
  Create and send professional invoices to clients directly from the app.
  
  ✓ Secure API Integration
  Safely connect your Hostinger and Namecheap accounts with encrypted 
  API key storage.
  
  ✓ Offline Access
  View your domains and services even without internet connection.
  
  ✓ Multi-Provider Support
  Currently supports Hostinger and Namecheap, with more providers coming soon.
  
  PERFECT FOR:
  • Web developers managing client domains
  • Digital agencies
  • Freelancers
  • Small businesses
  • Anyone managing multiple domains
  
  SECURITY & PRIVACY:
  Your data is protected with industry-standard encryption. API keys are 
  encrypted before storage, and all data is secured with row-level security.
  
  Get started today and take control of your domain renewals!
  ```

- **App icon**: Upload 512x512px PNG (32-bit, no transparency)
- **Feature graphic**: 1024x500px JPG or PNG
- **Phone screenshots**: At least 2, up to 8 (9:16 or 9:19.5 aspect ratio)
- **Tablet screenshots**: Optional but recommended
- **Category**: Productivity (or Business)
- **Tags**: domain management, hosting, renewals, web development

#### Contact Details
- **Email**: your-support-email@example.com
- **Phone**: Optional
- **Website**: Your company/app website
- **Privacy Policy URL**: **REQUIRED** - Host on your website

### 5. Content Rating

1. Fill out content rating questionnaire
2. Answer questions about app content
3. Receive rating (likely Everyone or Teen)

### 6. App Content

- **Privacy Policy**: Required - provide URL
- **Ads**: Select if app contains ads
- **Target audience**: Likely 13+ or 18+
- **COVID-19 contact tracing**: No
- **Data safety**: Complete data safety form
  - Collected data types: Email, API keys (encrypted)
  - Data usage: Account creation, service functionality
  - Security practices: Encryption in transit and at rest

### 7. Production Release

1. Upload AAB file
2. Fill in release notes:
   ```
   Initial release of Domain Renewal Manager
   
   Features:
   - Track domains and hosting from Hostinger and Namecheap
   - Push notifications for expiring services
   - Invoice generation
   - Secure API key management
   - Offline support
   ```
3. Set release to 100% of users (or use staged rollout)
4. Review and publish

### 8. Review Timeline

- **Initial review**: 1-3 days typically
- **Updates**: Usually faster, within 1 day

---

## Apple App Store Submission

### 1. Prerequisites

- Apple Developer account ($99/year)
- Signed iOS build
- App Store Connect access
- TestFlight testing completed (recommended)

### 2. Build Release IPA

```bash
# Build for iOS
eas build --platform ios --profile production

# Download the build when complete
```

### 3. Create App in App Store Connect

1. Go to [App Store Connect](https://appstoreconnect.apple.com)
2. Click "My Apps" → "+" → "New App"
3. Fill in:
   - **Platform**: iOS
   - **Name**: Domain Renewal Manager
   - **Primary Language**: English (U.S.)
   - **Bundle ID**: Select your bundle ID (e.g., com.yourcompany.domainmanager)
   - **SKU**: Unique identifier (e.g., DOMAIN-RENEWAL-001)
   - **User Access**: Full Access

### 4. App Information

- **Name**: Domain Renewal Manager (max 30 chars)
- **Subtitle**: Domain & Hosting Tracker (max 30 chars)
- **Privacy Policy URL**: **REQUIRED**
- **Category**: 
  - Primary: Productivity
  - Secondary: Business
- **License Agreement**: Standard Apple EULA (or custom)

### 5. Pricing and Availability

- **Price**: Free (or set tier)
- **Availability**: All territories (or select specific countries)

### 6. App Privacy

Fill out privacy details:
- **Data collection**: Yes
- **Data types**:
  - Contact Info: Email addresses
  - User Content: Other user content (API keys - encrypted)
- **Data usage**: 
  - App functionality
  - Developer's advertising or marketing
- **Data linked to user**: Yes
- **Tracking**: No (unless you add analytics)

### 7. Prepare for Submission

#### Screenshots Required
- **iPhone 6.7" (iPhone 14 Pro Max)**: 3-10 screenshots, 1290 x 2796 px
- **iPhone 6.5" (iPhone 11 Pro Max)**: 3-10 screenshots, 1242 x 2688 px
- **iPad Pro 12.9" (6th gen)**: 3-10 screenshots, 2048 x 2732 px

#### App Preview Video (Optional)
- 15-30 seconds
- Show key features
- No audio required but recommended

#### Description (Max 4000 chars)
```
Never miss a domain or hosting renewal again! Domain Renewal Manager helps 
you track expiration dates across Hostinger and Namecheap in one beautiful, 
easy-to-use app.

FEATURES:

• Domain & Hosting Tracking
Track all your domains and hosting services with color-coded urgency 
indicators

• Smart Notifications
Get notified 7 and 3 days before expiration

• Invoice Generation
Create and email professional invoices to clients

• Secure Integration
Encrypted API key storage keeps your data safe

• Offline Access
View your renewals even without internet

• Multi-Provider Support
Supports Hostinger and Namecheap

PERFECT FOR:
→ Web developers managing client domains
→ Digital agencies tracking multiple accounts
→ Freelancers staying organized
→ Small business owners

SECURITY FIRST:
Your API keys are encrypted with industry-standard security. All data is 
protected with row-level security and never shared with third parties.

Download now and take control of your domain renewals!
```

#### Keywords (Max 100 chars)
```
domain,hosting,renewal,tracker,hostinger,namecheap,web,developer,business
```

#### Promotional Text (Optional, 170 chars)
```
Track domain & hosting renewals from Hostinger and Namecheap. Get notified 
before expiration. Create invoices. Never lose a domain again!
```

### 8. Build Upload

1. Upload IPA using Transporter app or Xcode
2. Wait for processing (10-30 minutes)
3. Select build in App Store Connect
4. Fill in "What's New in This Version":
   ```
   Welcome to Domain Renewal Manager!
   
   • Track domains and hosting from Hostinger and Namecheap
   • Color-coded expiration warnings
   • Push notifications at 7 and 3 days
   • Invoice generation and email
   • Secure, encrypted API key storage
   • Offline access to your data
   ```

### 9. App Review Information

- **Contact Information**:
  - First Name
  - Last Name
  - Phone Number
  - Email
  
- **Demo Account**: Provide test credentials if login required
  - Username: test@example.com
  - Password: TestPassword123
  
- **Notes**: 
  ```
  This app requires API keys from Hostinger or Namecheap to function fully.
  For testing, use the provided demo account which has sample data.
  
  Test API keys (non-functional examples):
  - Hostinger: test_key_12345
  - Namecheap: test_key_67890
  ```

### 10. Submit for Review

1. Click "Add for Review"
2. Answer export compliance questions
3. Submit

### 11. Review Timeline

- **Initial review**: 24-48 hours typically
- **Updates**: Similar timeframe
- **Common rejection reasons**:
  - Broken links
  - Crashes
  - Missing privacy policy
  - Incomplete features
  - Poor UI/UX

---

## Post-Launch

### Both Stores

1. **Monitor Reviews**
   - Respond to user reviews promptly
   - Address bugs reported by users
   - Thank users for positive feedback

2. **Analytics**
   - Set up app analytics (Firebase, Mixpanel, etc.)
   - Track user engagement
   - Monitor crash reports

3. **Updates**
   - Plan regular updates
   - Fix bugs quickly
   - Add new features based on feedback

4. **Marketing**
   - Share on social media
   - Create landing page
   - Reach out to domain/hosting communities
   - Consider press releases

### ASO (App Store Optimization)

1. **Keywords**
   - Research and update keywords regularly
   - Monitor competitor keywords
   - A/B test app icons and screenshots

2. **Ratings**
   - Prompt users to rate at appropriate times
   - Address negative reviews
   - Aim for 4.5+ rating

3. **Conversion**
   - Optimize screenshots
   - Update description based on user feedback
   - Test different preview videos

---

## Required Assets Checklist

### Icons
- [ ] 1024x1024px App Icon (no transparency, no rounded corners)
- [ ] Adaptive icon for Android (optional but recommended)

### Screenshots

#### Android
- [ ] Phone: 1080x1920px or 1080x2340px (at least 2)
- [ ] 7" Tablet: 1200x1920px (optional)
- [ ] 10" Tablet: 1920x1200px (optional)

#### iOS
- [ ] 6.7" iPhone: 1290x2796px (at least 3)
- [ ] 6.5" iPhone: 1242x2688px (at least 3)
- [ ] 12.9" iPad: 2048x2732px (recommended)

### Graphics
- [ ] Feature graphic (Android): 1024x500px
- [ ] Preview video (optional): 15-30 seconds

### Legal
- [ ] Privacy Policy (hosted URL)
- [ ] Terms of Service (optional but recommended)
- [ ] EULA (can use standard)

### Metadata
- [ ] App name
- [ ] Short description (Android)
- [ ] Full description
- [ ] Keywords
- [ ] Category selection
- [ ] Age rating
- [ ] Support email
- [ ] Website URL

---

## Testing Before Submission

### Functional Testing
- [ ] Sign up/login works
- [ ] API key addition works
- [ ] Domain sync functions
- [ ] Notifications are received
- [ ] Invoice generation works
- [ ] All screens load correctly
- [ ] Navigation works smoothly
- [ ] Offline mode works
- [ ] Data persists correctly

### Device Testing
- [ ] Test on Android (multiple screen sizes)
- [ ] Test on iOS (multiple screen sizes)
- [ ] Test on tablets
- [ ] Test on different OS versions

### Performance
- [ ] App loads quickly
- [ ] No memory leaks
- [ ] Smooth animations
- [ ] Responsive UI

### Security
- [ ] API keys are encrypted
- [ ] No sensitive data in logs
- [ ] HTTPS only
- [ ] Session management works

---

## Budget Considerations

### One-Time Costs
- Google Play: $25 (one-time)
- Apple Developer: $99/year
- App icon design: $50-500 (if outsourced)
- Screenshots/graphics: $100-500 (if outsourced)

### Recurring Costs
- Supabase: Free tier (upgrade as needed)
- Apple Developer: $99/year
- Email service: $0-20/month
- Push notifications: Free (FCM)
- App updates: Developer time

### Total Estimated Launch Cost
- Minimum: ~$200 (DIY graphics)
- Comfortable: ~$500-1000 (professional assets)

---

**Good luck with your launch! 🚀**
