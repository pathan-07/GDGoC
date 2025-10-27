import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trophy } from 'lucide-react';

// API data interface (same as Leaderboard)
interface LeaderboardData {
  Name: string;
  Email: string;
  Profile_Link: string;
  Completed_Count: number;
  Completed_All: string;
  Finish_Time: string;
  Rank: string;
  Swag_Eligible: string;
}

// Vercel API endpoint
const API_URL = '/api/leaderboard';

const TierProgressBar = ({ completedStudents, totalStudents }: { completedStudents: number; totalStudents: number }) => {
  const tiers = [
    { name: 'Tier 3', target: 50, color: 'from-amber-600 to-yellow-700' },
    { name: 'Tier 2', target: 70, color: 'from-gray-300 to-gray-500' },
    { name: 'Tier 1', target: 100, color: 'from-yellow-400 to-orange-500' }
  ];

  // Find current tier (achieved tier)
  const currentTierIndex = tiers.findIndex(tier => completedStudents >= tier.target);
  const currentTier = currentTierIndex !== -1 ? tiers[currentTierIndex] : null;
  
  // Find next tier to achieve
  const nextTierIndex = tiers.findIndex(tier => completedStudents < tier.target);
  const nextTier = nextTierIndex !== -1 ? tiers[nextTierIndex] : null;
  
  // Calculate progress percentage based on next tier or current tier
  let progressPercentage = 0;
  if (nextTier) {
    const previousTarget = nextTierIndex > 0 ? tiers[nextTierIndex - 1].target : 0;
    progressPercentage = ((completedStudents - previousTarget) / (nextTier.target - previousTarget)) * 100;
  } else if (currentTier) {
    progressPercentage = 100; // All tiers achieved
  }

  progressPercentage = Math.min(Math.max(progressPercentage, 0), 100);

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Current Status */}
      <div className="text-center mb-8">
        <div className="text-5xl md:text-6xl font-bold text-cyan-400 mb-2">
          {completedStudents}/{totalStudents}
        </div>
        <p className="text-lg text-slate-300">
          Students completed Study Jam
        </p>
        {currentTier && (
          <div className="mt-4 inline-block px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full">
            <span className="text-white font-semibold">✅ {currentTier.name} Achieved!</span>
          </div>
        )}
      </div>

      {/* Progress Section */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        {/* Current vs Next Tier Display */}
        <div className="flex justify-between items-center mb-4">
          <div className="text-center">
            <div className="text-lg font-bold text-slate-100">
              {currentTier ? currentTier.name : "Starting Point"}
            </div>
            <div className="text-sm text-slate-400">
              {currentTier ? `${currentTier.target}+ students` : "0 students"}
            </div>
          </div>
          
          {nextTier && (
            <div className="text-center">
              <div className="text-lg font-bold text-cyan-400">
                {nextTier.name}
              </div>
              <div className="text-sm text-slate-400">
                {nextTier.target}+ students
              </div>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="relative mb-4">
          <div className="w-full h-6 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r ${nextTier ? nextTier.color : (currentTier ? currentTier.color : 'from-slate-600 to-slate-700')} transition-all duration-1000 ease-out`}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          
          {/* Progress Text */}
          <div className="text-center mt-2">
            <span className="text-sm text-slate-400">
              {progressPercentage.toFixed(1)}% progress to {nextTier ? nextTier.name : 'completion'}
            </span>
          </div>
        </div>

        {/* Next Goal Info */}
        {nextTier && (
          <div className="text-center p-3 bg-slate-700 rounded-lg">
            <p className="text-slate-300">
              <span className="font-semibold text-cyan-400">{nextTier.target - completedStudents}</span> more completions needed for{' '}
              <span className="font-bold text-slate-100">{nextTier.name}</span>
            </p>
          </div>
        )}

        {/* All Tiers Achieved */}
        {!nextTier && currentTier && (
          <div className="text-center p-3 bg-gradient-to-r from-green-800 to-emerald-800 rounded-lg">
            <p className="text-green-200 font-semibold">
              🎉 Congratulations! All tiers achieved!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const Homepage = () => {
  const [completedStudents, setCompletedStudents] = useState(0);
  const [totalStudents, setTotalStudents] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Fetching data from Vercel API for homepage...');
        const response = await fetch(API_URL);
        const apiResponse = await response.json();
        
        // Extract data from Vercel API response
        const data = apiResponse.data || apiResponse;
        
        if (Array.isArray(data)) {
          // Count total students and completed students
          setTotalStudents(data.length);
          const completed = data.filter((p: LeaderboardData) => p.Completed_All === "✅ Completed").length;
          setCompletedStudents(completed);
          
          console.log(`Homepage data loaded: ${completed}/${data.length} students completed`);
        } else {
          throw new Error('Invalid data format from Vercel API');
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        // Fallback to demo data
        setTotalStudents(150);
        setCompletedStudents(42);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    // No auto-refresh needed - Vercel Edge Functions handle caching
  }, []);

  return (
    <main className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          {/* GDG UVPCE */}
          <h1 className="text-2xl md:text-3xl font-semibold text-cyan-400 mb-4 tracking-wide">
            GDG UVPCE
          </h1>
          
          {/* STUDY JAM 2025 */}
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-bold text-slate-100 mb-8 leading-tight">
            STUDY JAM
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              2025
            </span>
          </h2>

          {/* Subtitle */}

        </div>

        {/* Progress Section */}
        <div className="mb-12">
          {loading ? (
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400 mb-4"></div>
              <p className="text-slate-400">Loading progress data...</p>
            </div>
          ) : (
            <TierProgressBar completedStudents={completedStudents} totalStudents={totalStudents} />
          )}
        </div>

        {/* Action Button */}
        <div className="text-center">
          <Link 
            to="/leaderboard"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-900/50 transform hover:scale-105"
          >
            <Trophy className="h-6 w-6" />
            View Full Leaderboard
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Homepage;