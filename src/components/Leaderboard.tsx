import { useState, useEffect, useCallback } from 'react';
import { Trophy, RefreshCw, Clock, Search, X } from 'lucide-react';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

// API data interface
interface LeaderboardData {
  Name: string;
  Completed_Count: number;
  Completed_All: string;
  Finish_Time: string;
  Access_Code_Redemption_Status: string;
  Logs: string;
  Rank?: string; // Optional since it's added by our code
}

// Vercel API endpoint (will be /api/leaderboard when deployed)
const API_URL = '/api/leaderboard';







const Leaderboard = () => {
  const [participants, setParticipants] = useState<LeaderboardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [cacheExpiryTime, setCacheExpiryTime] = useState<Date>(new Date());
  const [countdown, setCountdown] = useState<string>('--:--');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState<string>('');

  // Calculate next scheduled update time (10, 25, 40, 55 minutes past each hour)
  const getNextScheduledUpdate = useCallback((fromTime: Date = new Date()) => {
    const scheduleMinutes = [10, 25, 40, 55];
    const currentTime = new Date(fromTime);
    const currentMinutes = currentTime.getMinutes();
    
    // Find the next scheduled minute
    let nextMinute = scheduleMinutes.find(minute => minute > currentMinutes);
    
    // If no next minute in current hour, use first minute of next hour
    if (!nextMinute) {
      nextMinute = scheduleMinutes[0];
      currentTime.setHours(currentTime.getHours() + 1);
    }
    
    // Set the exact scheduled time
    currentTime.setMinutes(nextMinute, 0, 0); // Set minutes, seconds, milliseconds
    
    return currentTime;
  }, []);

  // Function to fetch data from Vercel Edge Function or direct API
  const fetchLeaderboardData = useCallback(async () => {
    // Use Vite proxy in development, Vercel API in production
    const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const apiUrl = isDev 
      ? '/api/leaderboard' // This will be proxied to Google Apps Script
      : API_URL;

    try {
      setLoading(true);
      setError(null);
      
      console.log(`Fetching data from ${isDev ? 'Google Apps Script (via proxy)' : 'Vercel API'}...`);
      
      let response;
      let retryCount = 0;
      const maxRetries = 3;
      
      while (retryCount < maxRetries) {
        try {
          response = await fetch(apiUrl, {
            method: 'GET',
            headers: {
              'Accept': 'application/json',
            },
            mode: 'cors',
          });
          
          if (response.ok) {
            break; // Success, exit retry loop
          }
          
          throw new Error(`HTTP ${response.status}`);
        } catch (fetchError) {
          retryCount++;
          console.warn(`Fetch attempt ${retryCount} failed:`, fetchError);
          
          if (retryCount >= maxRetries) {
            throw fetchError; // Re-throw the last error
          }
          
          // Wait before retrying (exponential backoff)
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, retryCount) * 1000));
        }
      }
      
      if (!response) {
        throw new Error('No response received from API');
      }


      
      if (!response.ok) {
        const errorText = await response.text();
        console.error(`API error response: ${errorText}`);
        throw new Error(`API responded with status: ${response.status} - ${errorText}`);
      }
      
      const apiResponse = await response.json();
      
      // Extract data - handle both Vercel wrapper and direct Google Apps Script response
      const data = isDev 
        ? apiResponse // Direct Google Apps Script returns array directly
        : (apiResponse.data || apiResponse); // Vercel wrapper has data property
      
      if (!Array.isArray(data)) {
        throw new Error('Invalid data format received from worker');
      }

      // Log data structure for debugging
      console.log(`Data loaded successfully: ${data.length} participants`);
      
      // More lenient validation - only filter out completely invalid entries
      const validData = data.filter(participant => {
        const isValid = participant && 
          typeof participant === 'object' && 
          participant.Name != null;
        
        if (!isValid) {
          console.warn('Invalid participant found:', participant);
        }
        return isValid;
      });
      
      if (validData.length !== data.length) {
        console.warn(`Filtered out ${data.length - validData.length} invalid entries`);
      }
      
      // Sort with new logic: Completed users first (by finish time), then by lab count (high to low), then alphabetically
      const sortedData = validData.sort((a, b) => {
        const aCompleted = a.Completed_All === "YES";
        const bCompleted = b.Completed_All === "YES";
        
        // If both completed or both not completed
        if (aCompleted === bCompleted) {
          if (aCompleted) {
            // Both completed - sort by finish time (earlier first)
            const timeA = a.Finish_Time || '';
            const timeB = b.Finish_Time || '';
            if (timeA && timeB) {
              return new Date(timeA).getTime() - new Date(timeB).getTime();
            }
            // If no finish time, sort by name
            return String(a.Name || '').localeCompare(String(b.Name || ''));
          } else {
            // Both not completed - sort by lab count (high to low), then alphabetically
            const countA = Number(a.Completed_Count) || 0;
            const countB = Number(b.Completed_Count) || 0;
            if (countB !== countA) {
              return countB - countA;
            }
            return String(a.Name || '').localeCompare(String(b.Name || ''));
          }
        }
        
        // One completed, one not - completed goes first
        return bCompleted ? 1 : -1;
      });
      
      // Add rank numbers
      const rankedData = sortedData.map((participant, index) => ({
        ...participant,
        Rank: (index + 1).toString()
      }));
      
      setParticipants(rankedData);
      
      // Use cached_at timestamp if available, otherwise current time
      const updateTime = (isDev || !apiResponse.cached_at) ? new Date() : new Date(apiResponse.cached_at);
      setLastUpdated(updateTime);
      
      // Calculate next scheduled update time (10, 25, 40, 55 minutes past each hour)
      const nextScheduledTime = getNextScheduledUpdate(updateTime);
      setCacheExpiryTime(nextScheduledTime);
      
      // Log cache status
      const cacheStatus = response.headers.get('X-Cache-Status') || 'UNKNOWN';
      console.log(`Data loaded successfully. Cache status: ${cacheStatus}`);
      console.log(`Next scheduled update: ${nextScheduledTime.toLocaleTimeString()}`);
      
    } catch (err) {
      console.error('Error fetching leaderboard data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch data from API');
    } finally {
      setLoading(false);
    }
  }, [getNextScheduledUpdate]);

  // Countdown timer effect
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const timeDiff = cacheExpiryTime.getTime() - now.getTime();
      
      if (timeDiff <= 0) {
        setCountdown('Ready!');
        return;
      }
      
      const minutes = Math.floor(timeDiff / (1000 * 60));
      const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
      
      setCountdown(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    };

    // Update countdown immediately
    updateCountdown();
    
    // Update countdown every second
    const interval = setInterval(updateCountdown, 1000);
    
    return () => clearInterval(interval);
  }, [cacheExpiryTime]);

  // Initial data fetch
  useEffect(() => {
    fetchLeaderboardData();
  }, [fetchLeaderboardData]);

  // Auto-refresh at scheduled times (10, 25, 40, 55 minutes past each hour)
  useEffect(() => {
    const scheduleNextRefresh = () => {
      const now = new Date();
      const nextUpdate = getNextScheduledUpdate(now);
      const timeUntilNext = nextUpdate.getTime() - now.getTime();
      
      console.log(`Next auto-refresh scheduled for: ${nextUpdate.toLocaleTimeString()}`);
      
      const timeoutId = setTimeout(() => {
        console.log('Auto-refreshing data...');
        fetchLeaderboardData();
        scheduleNextRefresh(); // Schedule the next refresh
      }, timeUntilNext);
      
      return timeoutId;
    };

    const timeoutId = scheduleNextRefresh();
    
    return () => clearTimeout(timeoutId);
  }, [fetchLeaderboardData, getNextScheduledUpdate]);

  // Filter participants based on debounced search term for better performance
  const filteredParticipants = (() => {
    try {
      return participants.filter(participant => {
        // Early return if no search term
        if (!debouncedSearchTerm) return true;
        
        // Safely convert Name to string for search
        const name = String(participant?.Name || '');
        
        const searchLower = debouncedSearchTerm.toLowerCase();
        return name.toLowerCase().includes(searchLower);
      });
    } catch (error) {
      console.error('Error filtering participants:', error);
      // Return all participants if filtering fails
      return participants;
    }
  })();

  const completedParticipants = participants.filter(p => p?.Completed_All === "YES").length;
  const totalBadges = 20; // Assuming 20 total badges for the study jam

  // Clear search function
  const clearSearch = () => {
    setSearchTerm('');
  };

  // Function to highlight search matches
  const highlightMatch = (text: string, searchTerm: string) => {
    // Convert to string safely and check for search term
    const textStr = String(text || '');
    if (!textStr || !searchTerm) return textStr;
    
    const regex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = textStr.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <span key={index} className="bg-cyan-400/20 text-cyan-300 px-1 rounded">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  // Debounce search term for better performance
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300); // 300ms debounce

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && searchTerm) {
        clearSearch();
      }
      // Focus search bar with Ctrl/Cmd + F
      if ((event.ctrlKey || event.metaKey) && event.key === 'f') {
        event.preventDefault();
        const searchInput = document.querySelector('input[aria-label="Search participants by name"]') as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-slate-900 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">
            🏆 Cloud Study Jam 2025 Leaderboard 🏆
          </h1>

          
          {/* Last Updated Info & Countdown */}
          <div className="mt-4 flex flex-col items-center gap-2 text-sm">
            <div className="flex items-center gap-2 text-slate-400">
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              <span>
                Last updated: {lastUpdated.toLocaleTimeString()} 
                {loading && " (Refreshing...)"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono">
              <Clock className="h-4 w-4 text-slate-400" />
              <span className="text-slate-400">Next auto-update:</span>
              <span className={`px-3 py-1 rounded border font-bold transition-colors ${
                countdown === 'Ready!' 
                  ? 'bg-green-800 border-green-600 text-green-300 animate-pulse' 
                  : 'bg-slate-800 border-slate-600 text-cyan-400'
              }`}>
                {countdown}
              </span>
              <span className="text-xs text-slate-500">
                (at {cacheExpiryTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})})
              </span>
            </div>
          </div>
        </div>



        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg">
            <div className="flex items-center gap-2">
              <span className="text-red-400">⚠️</span>
              <span>Error loading data: {error}</span>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-700 text-center">
            <div className="text-2xl font-bold text-cyan-400">{participants.length}</div>
            <div className="text-sm text-slate-400">Total Participants</div>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-700 text-center">
            <div className="text-2xl font-bold text-green-400">{completedParticipants}</div>
            <div className="text-sm text-slate-400">Eligible for Swags</div>
          </div>
          {/* Temporarily Hidden - Access Code Redeemed Card */}
          {/* <div className="bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-700 text-center">
            <div className="text-2xl font-bold text-purple-400">{participants.filter(p => p?.Access_Code_Redemption_Status === "YES").length}</div>
            <div className="text-sm text-slate-400">Access Code Redeemed</div>
          </div> */}
        </div>

        {/* Leaderboard Table */}
        {participants.length > 0 ? (
          <div className="bg-slate-800 rounded-xl shadow-lg border border-slate-700 overflow-hidden">
          <div className="bg-gradient-to-r from-cyan-900 to-blue-900 text-white p-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Community Leaderboard
              </h2>
              
              {/* Integrated Search Bar */}
              <div className="max-w-xs sm:max-w-md relative">
                <div className="relative flex items-center">
                  <Search className="absolute left-2 sm:left-3 h-3 sm:h-4 w-3 sm:w-4 text-cyan-200 z-10 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-1.5 sm:py-2 bg-cyan-800/30 border border-cyan-600/40 rounded-lg text-white placeholder:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:border-transparent transition-all duration-200 text-xs sm:text-sm backdrop-blur-sm"
                    aria-label="Search participants by name"
                  />
                  {searchTerm && (
                    <button
                      onClick={clearSearch}
                      className="absolute right-2 sm:right-3 p-1 text-cyan-200 hover:text-white transition-colors z-10 rounded focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-cyan-800"
                      aria-label="Clear search"
                      title="Clear search (Escape)"
                    >
                      <X className="h-3 sm:h-4 w-3 sm:w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
            
            {/* Search Results Info */}
            {searchTerm && searchTerm !== debouncedSearchTerm && (
              <div className="mt-3 text-sm text-cyan-200">
                <span className="inline-block animate-spin h-3 w-3 border border-cyan-200 border-t-transparent rounded-full mr-2"></span>
                Searching...
              </div>
            )}
            {debouncedSearchTerm && searchTerm === debouncedSearchTerm && (
              <div className="mt-3 text-sm text-cyan-200">
                Found <span className="text-white font-semibold">{filteredParticipants.length}</span> participant{filteredParticipants.length !== 1 ? 's' : ''} matching "<span className="text-cyan-100">{debouncedSearchTerm}</span>"
              </div>
            )}
          </div>

          {loading && participants.length === 0 ? (
            <div className="flex items-center justify-center py-12 bg-slate-800">
              <RefreshCw className="h-8 w-8 animate-spin text-cyan-400 mr-3" />
              <span className="text-slate-300">Loading leaderboard data...</span>
            </div>
          ) : filteredParticipants.length === 0 && participants.length > 0 && debouncedSearchTerm ? (
            <div className="flex items-center justify-center py-12 bg-slate-800">
              <div className="text-center px-4">
                <Search className="h-12 w-12 text-slate-500 mx-auto mb-3" />
                <span className="text-slate-300 block text-lg mb-1">No participants found</span>
                <span className="text-slate-400 text-sm mb-3">No matches for "<span className="text-slate-300">{debouncedSearchTerm}</span>"</span>
                <button
                  onClick={clearSearch}
                  className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white text-sm rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-800"
                >
                  Clear search
                </button>
              </div>
            </div>
          ) : (
            <div className="overflow-auto max-h-[500px] sm:max-h-[600px]">
              <Table className="min-w-[450px] sm:min-w-[800px]">
                <TableHeader className="bg-slate-700 sticky top-0 z-10">
                  <TableRow>
                    <TableHead className="text-slate-300 text-xs sm:text-sm px-1 sm:px-4">Name</TableHead>
                    {/* <TableHead className="w-16 sm:w-32 text-center text-slate-300 text-xs sm:text-sm px-0.5 sm:px-4">Redemption Status</TableHead> */}
                    <TableHead className="w-16 sm:w-32 text-center text-slate-300 text-xs sm:text-sm px-0.5 sm:px-4">Badges Completed</TableHead>
                    <TableHead className="w-20 sm:w-36 text-center text-slate-300 text-xs sm:text-sm px-0.5 sm:px-4">Eligible for Swags</TableHead>
                  </TableRow>
                </TableHeader>
                  <TableBody>
                    {filteredParticipants.map((participant, index) => {
                      // Find the original rank of this participant (with safety check)
                      const originalRank = participants.findIndex(p => p?.Name === participant?.Name) + 1;
                      return (
                        <TableRow 
                          key={`${participant.Name}-${index}`}
                          className={`hover:bg-slate-700/50 transition-colors ${originalRank <= 3 ? 'bg-gradient-to-r from-slate-700/30 to-slate-600/30' : 'bg-slate-800'}`}
                        >
                        {/* Name Column with Medal for Completed Users */}
                        <TableCell className="py-2 sm:py-3 px-1 sm:px-4">
                          <div className="flex items-start gap-1 sm:gap-2">
                            <div className="font-medium text-slate-200 text-xs sm:text-sm leading-tight break-words min-w-0 flex-1">
                              <div className="break-words whitespace-normal">
                                {highlightMatch(participant?.Name || 'Unknown', debouncedSearchTerm)}
                              </div>
                            </div>
                            {participant?.Completed_All === "YES" && (
                              <div className="flex items-center flex-shrink-0 mt-0.5 sm:mt-0" title="Study Jam Completed">
                                <Trophy className="h-3 w-3 sm:h-5 sm:w-5 text-yellow-400" fill="currentColor" />
                              </div>
                            )}
                          </div>
                        </TableCell>                        {/* Redemption Status - Temporarily Hidden */}
                        {/* <TableCell className="text-center py-2 sm:py-3 px-0.5 sm:px-4">
                          <Badge 
                            variant={participant?.Access_Code_Redemption_Status === "YES" ? 'success' : 'secondary'}
                            className="text-xs px-1 sm:px-2"
                          >
                            <span className="hidden sm:inline">{participant?.Access_Code_Redemption_Status === "YES" ? "✅ Yes" : "❌ No"}</span>
                            <span className="sm:hidden">{participant?.Access_Code_Redemption_Status === "YES" ? "✅" : "❌"}</span>
                          </Badge>
                        </TableCell> */}

                        {/* Badges Completed with Progress Bar */}
                        <TableCell className="text-center py-2 sm:py-3 px-0.5 sm:px-4">
                          <div className="flex flex-col items-center">
                            <span className="text-xs sm:text-sm font-semibold text-slate-200 mb-1">
                              {participant?.Completed_Count || 0}/{totalBadges}
                            </span>
                            <div className="w-6 sm:w-16 h-1.5 sm:h-2 bg-slate-700 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
                                style={{ width: `${((participant?.Completed_Count || 0) / totalBadges) * 100}%` }}
                              />
                            </div>
                          </div>
                        </TableCell>

                        {/* Eligible for Swags */}
                        <TableCell className="text-center py-2 sm:py-3 px-0.5 sm:px-4">
                          <Badge 
                            variant={participant?.Completed_All === "YES" ? 'success' : 'outline'}
                            className="text-xs px-1 sm:px-2"
                          >
                            <span className="hidden sm:inline">{participant?.Completed_All === "YES" ? "✅ Eligible" : "❌ Not Eligible"}</span>
                            <span className="sm:hidden">{participant?.Completed_All === "YES" ? "✅" : "❌"}</span>
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  </TableBody>
                </Table>
            </div>
          )}
        </div>
        ) : (
          <div className="bg-slate-800 rounded-xl shadow-lg border border-slate-700 overflow-hidden">
            <div className="bg-gradient-to-r from-cyan-900 to-blue-900 text-white p-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Community Leaderboard
              </h2>
            </div>
            <div className="flex items-center justify-center py-12 bg-slate-800">
              <div className="text-center">
                <span className="text-slate-300 block text-lg mb-1">No participants data available</span>
                <span className="text-slate-400 text-sm">Please try refreshing the page</span>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Stats */}
        <div className="mt-6 text-center text-slate-400">
          <p className="text-sm">
            {debouncedSearchTerm 
              ? `Showing ${filteredParticipants.length} of ${participants.length} participants` 
              : `Showing ${participants.length} participants`
            } 
          </p>
          {participants.length > 0 && (
            <div className="flex flex-col gap-1 mt-2 text-xs">
              <p>Last refresh: {lastUpdated.toLocaleString()}</p>
              <p className="text-cyan-400">
                Next auto-update: {cacheExpiryTime.toLocaleTimeString()} (in {countdown})
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;