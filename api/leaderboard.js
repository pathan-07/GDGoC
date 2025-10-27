// Vercel Edge Function for caching Google Apps Script API
export const config = {
  runtime: 'edge',
  regions: ['iad1'] // Use the region closest to your users
};

// Your Google Apps Script API URL
const GOOGLE_APPS_SCRIPT_URL = '';

// Cache duration: 15 minutes (sync with scheduled updates at 10, 25, 40, 55 minutes)
const CACHE_DURATION = 900; // 15 minutes in seconds

export default async function handler(request) {
  // Handle CORS preflight requests
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    });
  }

  // Only allow GET requests
  if (request.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }

  try {
    console.log('Fetching data from Google Apps Script API...');
    
    // Fetch data from Google Apps Script
    const apiResponse = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      headers: {
        'User-Agent': 'GDG-Leaderboard-Vercel/1.0',
      },
    });

    if (!apiResponse.ok) {
      throw new Error(`Google Apps Script API responded with status: ${apiResponse.status}`);
    }

    const data = await apiResponse.json();

    if (!Array.isArray(data)) {
      throw new Error('Invalid data format from Google Apps Script API');
    }

    console.log(`Successfully fetched ${data.length} participants from API`);

    // Create response with caching headers
    const response = new Response(JSON.stringify({
      data: data,
      cached_at: new Date().toISOString(),
      cache_duration_seconds: CACHE_DURATION,
      total_participants: data.length,
      completed_participants: data.filter(p => p.Completed_All === "✅ Completed").length
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        // Vercel Edge Caching Headers
        'Cache-Control': `public, s-maxage=${CACHE_DURATION}, stale-while-revalidate=${CACHE_DURATION * 2}`,
        'CDN-Cache-Control': `max-age=${CACHE_DURATION}`,
        'Vercel-CDN-Cache-Control': `max-age=${CACHE_DURATION}`,
        // Custom headers for monitoring
        'X-Cache-Status': 'MISS',
        'X-Cache-Duration': `${CACHE_DURATION}s`,
        'X-Last-Updated': new Date().toISOString(),
      },
    });

    return response;

  } catch (error) {
    console.error('Error fetching from Google Apps Script API:', error);
    
    // Return error response
    return new Response(JSON.stringify({
      error: 'Failed to fetch leaderboard data',
      message: error.message,
      timestamp: new Date().toISOString(),
      // Provide fallback data structure
      data: [],
      cached_at: new Date().toISOString(),
      cache_duration_seconds: CACHE_DURATION
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        // Don't cache error responses
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    });
  }
}