import { useState, useEffect } from 'react';
import { BookOpen, ExternalLink, Star, Check } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

// Study Jam Labs data
const labs = [
   {
    id: 1,
    name: "The Basics of Google Cloud Compute",
    imageUrl: "https://cdn.qwiklabs.com/IM6wQTWPC6gNj83rpYZAT8ZRVDSNDAejZOv2669jOd8%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/754?utm_source=gcaf-site&utm_medium=website&utm_campaign=arcade-facilitator24",
    isCompleted: false
  },
  {
    id: 2,
    name: "Get Started with Cloud Storage",
    imageUrl: "https://cdn.qwiklabs.com/kuaGVEw6SmwSZvIEmzgw20IjhRG18j1ZYD40NowhrO4%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/725?utm_source=gcaf-site&utm_medium=website&utm_campaign=arcade-facilitator24",
    isCompleted: false
  },
  {
    id: 3,
    name: "Get Started with Pub/Sub",
    imageUrl: "https://cdn.qwiklabs.com/HDQKD%2Btnlq2juEuFJFBBmtJ9JWrHrbVI0v7J8uQp1VA%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/728?utm_source=gcaf-site&utm_medium=website&utm_campaign=arcade-facilitator24",
    isCompleted: false
  },
  {
    id: 4,
    name: "Get Started with API Gateway",
    imageUrl: "https://cdn.qwiklabs.com/p4abbcLtmsng92YCgnUZjS41b6t6vr%2FcebRrv0wBroE%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/662?utm_source=gcaf-site&utm_medium=website&utm_campaign=arcade-facilitator24",
    isCompleted: false
  },
  {
    id: 5,
    name: "Get Started with Looker",
    imageUrl: "https://cdn.qwiklabs.com/ulqjHgtu%2Bk%2B8y8mj14KaWAF2o5m8kUPdFRSkjd0Bh7I%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/647?utm_source=gcaf-site&utm_medium=website&utm_campaign=arcade-facilitator24",
    isCompleted: false
  },
  {
    id: 6,
    name: "Get Started with Dataplex",
    imageUrl: "https://cdn.qwiklabs.com/2tJ1LSxF0ZRz71mWC1oyfMl71xyysS8RcfJThsnrXTM%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/726?utm_source=gcaf-site&utm_medium=website&utm_campaign=arcade-facilitator24",
    isCompleted: false
  },
  {
    id: 7,
    name: "Get Started with Google Workspace Tools",
    imageUrl: "https://cdn.qwiklabs.com/dBCW5W%2B3GnYkggMUwTo3NBLf3W1pWwP2hUbzy3%2FCCZ8%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/676?utm_source=gcaf-site&utm_medium=website&utm_campaign=arcade-facilitator24",
    isCompleted: false
  },
  {
    id: 8,
    name: "App Building with AppSheet",
    imageUrl: "https://cdn.qwiklabs.com/%2BHiaxttmNQhNTMn9kWXTSJGmqrPW2XD3hPu%2BduzXvxQ%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/635",
    isCompleted: false
  },
  {
    id: 9,
    name: "Develop with Apps Script and AppSheet",
    imageUrl: "https://cdn.qwiklabs.com/vjyujWQAvAJDCAw%2BFY%2F6AOqEEKNXJ6y7hiBRHadG9IY%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/715",
    isCompleted: false
  },
  {
    id: 10,
    name: "Develop Gen AI Apps with Gemini and Streamlit",
    imageUrl: "https://cdn.qwiklabs.com/gLzAbhSYQT%2BcwGSIsTo7jFVC6Z71l3k8F4jMTElLAqQ%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/978",
    isCompleted: false
  },
  {
    id: 11,
    name: "Build a Website on Google Cloud",
    imageUrl: "https://cdn.qwiklabs.com/Rv0QhP4yVyrmO68%2Fe45arpXtdZgM%2BolI2G6JdFN1y0Y%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/638",
    isCompleted: false
  },
  {
    id: 12,
    name: "Set Up a Google Cloud Network",
    imageUrl: "https://cdn.qwiklabs.com/RIYYNU%2BR2ph1OI51G3CNug%2FvziE7K1cVWxX96RWfS%2F4%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/641",
    isCompleted: false
  },
  {
    id: 13,
    name: "Store, Process, and Manage Data on Google Cloud - Console",
    imageUrl: "https://cdn.qwiklabs.com/IBk%2B54Lh16e0KAao3UrPB6buPf5tzxOwSPnVPkmE50s%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/658",
    isCompleted: false
  },
  {
    id: 14,
    name: "Cloud Run Functions: 3 Ways",
    imageUrl: "https://cdn.qwiklabs.com/1nt6qVofyc4V2sOlyDZF85hTF3JIehVPWQkKKcQaaiI%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/696",
    isCompleted: false
  },
  {
    id: 15,
    name: "App Engine: 3 Ways",
    imageUrl: "https://cdn.qwiklabs.com/%2Fus%2B9SsjBJvNFaAG9KABofDumpomMuhFAIJrP23UqIE%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/671",
    isCompleted: false
  },
  {
    id: 16,
    name: "Cloud Speech API: 3 Ways",
    imageUrl: "https://cdn.qwiklabs.com/Kuk%2BNWucV0QlygxvAs33Octfp6RVtr1YqCmf803l1Gs%3D",
    labUrl: "http://cloudskillsboost.google/course_templates/700",
    isCompleted: false
  },
  {
    id: 17,
    name: "Monitoring in Google Cloud",
    imageUrl: "https://cdn.qwiklabs.com/s7GqrFeMrvzz%2Bll7n2vKP8bTadKQ5gOvBTkqHTKMcAI%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/747",
    isCompleted: false
  },
  {
    id: 18,
    name: "Analyze Speech and Language with Google APIs",
    imageUrl: "https://cdn.qwiklabs.com/9l3ABNdsyhUC0bPIs6Vf1sAGsC4nb7UGe9GuP39%2FwKI%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/634",
    isCompleted: false
  },
  {
    id: 19,
    name: "Prompt Design in Vertex AI",
    imageUrl: "https://cdn.qwiklabs.com/s%2FZRePds6xWgygxn10JCzWgR584W9Df2%2BngG2Leq0dI%3D",
    labUrl: "https://www.cloudskillsboost.google/course_templates/976",
    isCompleted: false
  },
  {
    id: 20,
    name: "Level 3: Generative AI",
    imageUrl: "https://cdn.qwiklabs.com/nYW8XtZlxPdO9%2FXUNAmdYmsFYEXj9KnmgLYH5aFre44%3D",
    labUrl: "https://www.cloudskillsboost.google/games/6554",
    isCompleted: false
  }
];



const LabCard = ({ 
  lab, 
  isCompleted, 
  onToggleComplete 
}: { 
  lab: typeof labs[0];
  isCompleted: boolean;
  onToggleComplete: (id: number) => void;
}) => {
  
  return (
    <Card className={`bg-gradient-to-br transition-all duration-300 group overflow-hidden hover:shadow-2xl ${
      isCompleted 
        ? 'from-green-800/30 to-emerald-700/30 border-green-500/50 shadow-lg shadow-green-900/20' 
        : 'from-slate-800 to-slate-700 border-slate-600'
    }`}>
      {/* Header with Skill label and completion toggle */}
      <div className="flex justify-between items-center">
        <div className={`text-white px-3 py-1 text-xs font-semibold w-fit rounded-br-lg ${
          isCompleted ? 'bg-green-500' : 'bg-cyan-500'
        }`}>
          {isCompleted ? '✓ Lab' : 'Lab'}
        </div>
        <label className="flex items-center cursor-pointer m-2">
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={() => onToggleComplete(lab.id)}
            className="sr-only"
          />
          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 ${
            isCompleted
              ? 'bg-green-500 border-green-500 text-white'
              : 'bg-transparent border-slate-400 hover:border-slate-300'
          }`}>
            {isCompleted && <Check className="h-3 w-3" />}
          </div>
        </label>
      </div>
      
      {/* Lab Image Section */}
      <div className="flex justify-center pt-4 pb-4">
        <div className="relative w-48 h-32 mx-auto overflow-hidden rounded-lg group-hover:scale-105 transition-transform duration-300 bg-slate-800">
          <img 
            src={lab.imageUrl} 
            alt={lab.name}
            className="w-full h-full object-contain p-2"
            onError={(e) => {
              // Fallback to icon if image fails to load
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const fallback = target.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = 'flex';
            }}
          />
          <div className="hidden absolute inset-0 items-center justify-center bg-slate-800 rounded-lg">
            <BookOpen className="h-12 w-12 text-cyan-400" />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-4 pb-4">
        <h3 className="text-slate-100 font-semibold text-lg mb-1 group-hover:text-cyan-400 transition-colors">
          {lab.name}
        </h3>
        
        <div className="flex items-center justify-between text-cyan-400 text-sm mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            <span>Study Jam Lab</span>
          </div>
          {isCompleted && (
            <Badge variant="success" className="gap-1 text-xs">
              <Star className="h-3 w-3" fill="currentColor" />
              Completed
            </Badge>
          )}
        </div>

        {/* Full Width Button */}
        <Button 
          className={`w-full border-0 rounded-lg py-3 font-medium transition-all duration-300 group-hover:shadow-lg ${
            isCompleted 
              ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 shadow-green-900/50' 
              : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-cyan-900/50'
          } text-white`}
          onClick={() => window.open(lab.labUrl, '_blank')}
        >
          {isCompleted ? 'Review Challenge' : 'Start Challenge'}
          <ExternalLink className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </Card>
  );
};



const Syllabus = () => {
  const [completedItems, setCompletedItems] = useState<{ [key: number]: boolean }>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Cookie helper functions
  const setCookie = (name: string, value: string, days: number = 365) => {
    try {
      const expires = new Date();
      expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
      document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict`;
    } catch (error) {
      console.error('Error setting cookie:', error);
    }
  };

  const getCookie = (name: string): string | null => {
    try {
      const nameEQ = name + "=";
      const ca = document.cookie.split(';');
      for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
      }
      return null;
    } catch (error) {
      console.error('Error getting cookie:', error);
      return null;
    }
  };

  // Load completion status from localStorage and cookies on component mount
  useEffect(() => {
    try {
      let saved = null;
      
      // Try localStorage first
      try {
        saved = localStorage.getItem('gdg-study-jam-completed-items');
      } catch (localStorageError) {
        console.warn('localStorage not available, trying cookies:', localStorageError);
      }
      
      // If localStorage failed or empty, try cookies
      if (!saved) {
        saved = getCookie('gdg-study-jam-completed-items');
      }
      
      if (saved) {
        const parsedData = JSON.parse(saved);
        setCompletedItems(parsedData);
        console.log('Loaded progress:', parsedData);
      } else {
        console.log('No saved progress found');
      }
    } catch (error) {
      console.error('Error loading completion status:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save completion status to both localStorage and cookies whenever it changes
  useEffect(() => {
    if (!isLoaded) return; // Don't save until initial load is complete
    
    try {
      const dataString = JSON.stringify(completedItems);
      
      // Save to localStorage
      try {
        localStorage.setItem('gdg-study-jam-completed-items', dataString);
        console.log('Saved to localStorage:', completedItems);
      } catch (localStorageError) {
        console.warn('localStorage save failed:', localStorageError);
      }
      
      // Save to cookies as backup
      setCookie('gdg-study-jam-completed-items', dataString, 365);
      console.log('Saved to cookies:', completedItems);
      
    } catch (error) {
      console.error('Error saving completion status:', error);
    }
  }, [completedItems, isLoaded]);

  // Toggle completion status for an item
  const toggleCompletion = (id: number) => {
    setCompletedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Calculate completed count using localStorage data
  const completedLabs = labs.filter(lab => completedItems[lab.id]).length;

  return (
    <div className="min-h-screen bg-slate-900 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!isLoaded && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400 mx-auto mb-4"></div>
            <p className="text-slate-400">Loading your progress...</p>
          </div>
        )}
        
        {isLoaded && (
          <>
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
                Study Jam Labs
              </h1>
              <p className="text-slate-400 mb-4">
                Complete all 20 hands-on labs to master Google Cloud technologies. Click the toggle buttons to track your progress.
              </p>
          <div className="flex justify-center gap-4">
            <Button
              onClick={() => {
                const allItems = labs.reduce((acc, item) => {
                  acc[item.id] = true;
                  return acc;
                }, {} as { [key: number]: boolean });
                setCompletedItems(allItems);
                console.log('Marked all labs as complete');
              }}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              Mark All Complete
            </Button>
            <Button
              onClick={() => {
                setCompletedItems({});
                console.log('Cleared all progress');
              }}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-800"
            >
              Clear All Progress
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-700 text-center">
            <div className="text-2xl font-bold text-cyan-400">{labs.length}</div>
            <div className="text-sm text-slate-400">Total Labs</div>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-700 text-center">
            <div className="text-2xl font-bold text-green-400">{completedLabs}</div>
            <div className="text-sm text-slate-400">Labs Completed</div>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-700 text-center">
            <div className="text-2xl font-bold text-yellow-400">
              {Math.round((completedLabs / labs.length) * 100)}%
            </div>
            <div className="text-sm text-slate-400">Overall Progress</div>
            <div className="w-full bg-slate-600 rounded-full h-2 mt-2">
              <div 
                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                style={{ 
                  width: `${(completedLabs / labs.length) * 100}%` 
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Labs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {labs.map((lab) => (
            <LabCard 
              key={lab.id} 
              lab={lab} 
              isCompleted={!!completedItems[lab.id]}
              onToggleComplete={toggleCompletion}
            />
          ))}
        </div>

        {/* Bottom Info */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg p-6">
            <h3 className="text-xl font-bold mb-2">🎯 Complete Your Journey!</h3>
            <p className="text-cyan-100">
              Finish all 20 Study Jam labs to master Google Cloud and earn exclusive rewards. 
              Each lab completed brings you closer to becoming a certified cloud expert!
            </p>
          </div>
        </div>
        </>
        )}
      </div>
    </div>
  );
};

export default Syllabus;