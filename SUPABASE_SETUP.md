# Supabase Setup Guide

## Quick Start

This guide will walk you through setting up the Supabase backend for the Domain Renewal Manager app.

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Fill in:
   - **Name**: Domain Renewal Manager
   - **Database Password**: Generate a strong password (save it!)
   - **Region**: Choose closest to your users
4. Click "Create new project"
5. Wait 2-3 minutes for setup to complete

## Step 2: Get Project Credentials

1. In your project dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: `eyJhbGc...` (long string)
3. Save these for the `.env` file

## Step 3: Setup Database Schema

1. In Supabase Dashboard, click **SQL Editor** (left sidebar)
2. Click **New Query**
3. Copy the entire contents of `supabase/schema.sql` from this project
4. Paste into the SQL editor
5. Click **Run** (bottom right)
6. You should see "Success. No rows returned" - this is correct!

**Verify**: Go to **Database** → **Tables** and you should see:
- domains
- hosting_services
- api_keys
- invoices
- notification_logs

## Step 4: Deploy Edge Functions

### Install Supabase CLI

```bash
# macOS/Linux
brew install supabase/tap/supabase

# Windows
scoop bucket add supabase https://github.com/supabase/scoop-bucket.git
scoop install supabase

# Alternative: npm
npm install -g supabase
```

### Login and Link Project

```bash
# Login to Supabase
supabase login

# Navigate to project directory
cd /home/guru/guru/app/domain-renewal-manager

# Link to your project (get project ref from dashboard URL)
supabase link --project-ref your-project-ref
```

### Deploy Functions

```bash
# Deploy all Edge Functions
supabase functions deploy sync-domains
supabase functions deploy send-notifications
supabase functions deploy send-invoice

# Verify deployment
supabase functions list
```

## Step 5: Set Edge Function Secrets

Go to **Edge Functions** → **Manage secrets** in Supabase Dashboard, or use CLI:

```bash
# Generate encryption key
ENCRYPTION_KEY=$(openssl rand -base64 32)

# Set secrets
supabase secrets set ENCRYPTION_KEY="$ENCRYPTION_KEY"
supabase secrets set FCM_SERVER_KEY="your-fcm-key-here"
supabase secrets set EMAIL_API_KEY="your-email-api-key-here"
```

**Save the ENCRYPTION_KEY** - you'll need it for the app's `.env` file!

## Step 6: Configure App Environment

1. In the app directory, create `.env`:
   ```bash
   cp .env.sample .env
   ```

2. Edit `.env` with your values:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...your-anon-key
   EXPO_PUBLIC_ENCRYPTION_KEY=your-encryption-key-from-step-5
   ```

## Step 7: Test Connection

```bash
# Start the app
npm start

# Run on your device/emulator
# Press 'a' for Android or 'i' for iOS
```

Try to sign up with a test account. If successful, check Supabase Dashboard → **Authentication** → **Users** to see your user.

## Step 8: Setup Scheduled Tasks (Optional)

For automatic domain syncing and notifications:

### Using Supabase Cron (Recommended)

1. Install pg_cron extension:
   ```sql
   -- Run in SQL Editor
   CREATE EXTENSION IF NOT EXISTS pg_cron;
   ```

2. Create cron jobs:
   ```sql
   -- Sync domains daily at 2 AM
   SELECT cron.schedule(
     'sync-domains-daily',
     '0 2 * * *',
     $$
     SELECT net.http_post(
       url:='https://your-project.supabase.co/functions/v1/sync-domains',
       headers:='{"Authorization": "Bearer YOUR_SERVICE_ROLE_KEY"}'::jsonb
     );
     $$
   );

   -- Send notifications daily at 9 AM
   SELECT cron.schedule(
     'send-notifications-daily',
     '0 9 * * *',
     $$
     SELECT net.http_post(
       url:='https://your-project.supabase.co/functions/v1/send-notifications',
       headers:='{"Authorization": "Bearer YOUR_SERVICE_ROLE_KEY"}'::jsonb
     );
     $$
   );
   ```

### Alternative: External Cron Service

Use services like:
- **Cron-job.org** (free)
- **EasyCron** (free tier)
- **GitHub Actions** (free for public repos)

Example GitHub Action (`.github/workflows/sync-domains.yml`):
```yaml
name: Sync Domains
on:
  schedule:
    - cron: '0 2 * * *'  # Daily at 2 AM UTC

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - name: Call sync-domains function
        run: |
          curl -X POST https://your-project.supabase.co/functions/v1/sync-domains \
            -H "Authorization: Bearer ${{ secrets.SUPABASE_ANON_KEY }}"
```

## Step 9: Enable Real-time (Optional)

For real-time domain updates:

1. Go to **Database** → **Replication**
2. Enable replication for these tables:
   - domains
   - hosting_services
   - invoices
3. Click **Save**

Update app to listen to real-time changes:
```typescript
// In domainService.ts
const subscription = supabase
  .channel('domains-changes')
  .on('postgres_changes', 
    { event: '*', schema: 'public', table: 'domains' },
    (payload) => {
      console.log('Domain changed:', payload)
      // Refresh domain list
    }
  )
  .subscribe()
```

## Troubleshooting

### Error: "relation does not exist"
- SQL schema wasn't applied correctly
- Re-run the SQL from `supabase/schema.sql`

### Error: "JWT expired"
- User session expired
- Sign out and sign in again

### Error: "permission denied for table"
- RLS policies not set up correctly
- Verify schema.sql was applied completely

### Edge Functions not working
- Check function logs in Dashboard → Edge Functions → Logs
- Verify secrets are set correctly
- Check function deployment status

### API keys not decrypting
- ENCRYPTION_KEY mismatch between app and Edge Functions
- Ensure same key is used in both places

## Database Backup

**Important**: Enable automatic backups!

1. Go to **Settings** → **Database**
2. Under "Automated Backups", ensure it's enabled
3. Free tier: Daily backups for 7 days
4. Pro tier: Point-in-time recovery

## Security Checklist

- [ ] RLS enabled on all tables
- [ ] API keys encrypted before storage
- [ ] Service role key never exposed to client
- [ ] Environment variables in `.env`, not committed
- [ ] Edge Function secrets configured
- [ ] Strong database password
- [ ] 2FA enabled on Supabase account

## Monitoring

### Check Database Usage
- Dashboard → **Reports**
- Monitor database size (free tier: 500MB)
- Monitor API requests (free tier: 50k requests/month)

### Check Edge Function Usage
- Dashboard → **Edge Functions**
- Monitor invocations (free tier: 500k invocations/month)

## Scaling Considerations

### Free Tier Limits
- Database: 500 MB
- API Requests: 50k/month
- Storage: 1 GB
- Edge Functions: 500k invocations/month

### When to Upgrade
- Database growing beyond 500 MB
- More than 50k API requests/month
- Need point-in-time recovery
- Want custom domain

### Pro Plan ($25/month)
- 8 GB database
- 5M API requests/month
- 100 GB storage
- 2M Edge Function invocations
- Daily backups with point-in-time recovery

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase CLI Reference](https://supabase.com/docs/reference/cli)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Edge Functions Guide](https://supabase.com/docs/guides/functions)

## Support

For Supabase-related issues:
- [Supabase Discord](https://discord.supabase.com)
- [GitHub Discussions](https://github.com/supabase/supabase/discussions)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/supabase)

---

**Setup Complete!** 🎉

Your Supabase backend is now ready. Test the app to ensure everything works correctly.
