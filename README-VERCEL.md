# Vercel GDG Leaderboard

This project uses Vercel Edge Functions to cache Google Apps Script API calls.

## Environment Variables

No environment variables needed - the Google Apps Script URL is configured in `/api/leaderboard.js`

## Deployment

1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

## API Endpoint

- Production: `https://your-app.vercel.app/api/leaderboard`
- Local dev: `http://localhost:3000/api/leaderboard` (when using `vercel dev`)

## Caching

- 30-minute cache duration
- Automatic cache invalidation
- Stale-while-revalidate for better performance