import React, { useState, useEffect } from 'react';

// Utility functions and data
const RANKS = [
  { name: 'Beginner', emoji: '🌱', minTokens: 0, color: 'green' },
  { name: 'Starter', emoji: '🌿', minTokens: 500, color: 'blue' },
  { name: 'Rookie', emoji: '⚡', minTokens: 1500, color: 'yellow' },
  { name: 'All-Star', emoji: '🌟', minTokens: 3000, color: 'orange' },
  { name: 'Champion', emoji: '🏆', minTokens: 5000, color: 'purple' },
  { name: 'Legend', emoji: '🐉', minTokens: 8000, color: 'red' },
  { name: 'Beast', emoji: '👑', minTokens: 12000, color: 'gold' }
];

const SPORTS = [
  {
    id: 1,
    name: 'Football',
    emoji: '⚽',
    drills: [
      { name: '20 Toe Taps', reward: 50, description: 'Quick footwork drill' },
      { name: '10 Dribble Cones', reward: 75, description: 'Ball control practice' },
      { name: '5 Wall Passes', reward: 100, description: 'First touch control' },
      { name: '30 Second Juggling', reward: 125, description: 'Ball coordination' },
      { name: 'Penalty Shootout', reward: 150, description: 'Accuracy training' }
    ]
  },
  {
    id: 2,
    name: 'Basketball',
    emoji: '🏀',
    drills: [
      { name: '20 Free Throws', reward: 50, description: 'Shooting accuracy' },
      { name: '10 Layups', reward: 75, description: 'Finishing practice' },
      { name: '15 Dribble Drills', reward: 100, description: 'Ball handling' },
      { name: '3-Point Contest', reward: 125, description: 'Long range shooting' },
      { name: '20 Defensive Slides', reward: 150, description: 'Defensive movement' }
    ]
  },
  {
    id: 3,
    name: 'Tennis',
    emoji: '🎾',
    drills: [
      { name: '30 Forehands', reward: 50, description: 'Groundstroke practice' },
      { name: '30 Backhands', reward: 75, description: 'Two-handed backhand' },
      { name: '20 Serves', reward: 100, description: 'Service accuracy' },
      { name: '25 Volleys', reward: 125, description: 'Net play practice' },
      { name: '15 Overhead Smashes', reward: 150, description: 'Power shots' }
    ]
  },
  {
    id: 4,
    name: 'Swimming',
    emoji: '🏊',
    drills: [
      { name: '10 Laps Freestyle', reward: 50, description: 'Endurance swimming' },
      { name: '5 Laps Butterfly', reward: 75, description: 'Power stroke' },
      { name: '8 Laps Backstroke', reward: 100, description: 'Back technique' },
      { name: '30 Second Treading', reward: 125, description: 'Breath control' },
      { name: '6 Laps Breaststroke', reward: 150, description: 'Breast stroke form' }
    ]
  },
  {
    id: 5,
    name: 'Athletics',
    emoji: '🏃',
    drills: [
      { name: '5 Sprints', reward: 50, description: 'Speed training' },
      { name: '10 Long Jumps', reward: 75, description: 'Explosive power' },
      { name: '15 High Knees', reward: 100, description: 'Running form' },
      { name: '3 Mile Run', reward: 125, description: 'Cardio endurance' },
      { name: '20 Butt Kicks', reward: 150, description: 'Hamstring flexibility' }
    ]
  },
  {
    id: 6,
    name: 'Hockey',
    emoji: '🏒',
    drills: [
      { name: '50 Stickhandles', reward: 50, description: 'Puck control skills' },
      { name: '15 Skating Drills', reward: 75, description: 'Ice skating technique' },
      { name: '30 Passes', reward: 100, description: 'Team passing accuracy' },
      { name: '20 Slap Shots', reward: 125, description: 'Shooting power practice' },
      { name: '10 Penalty Shots', reward: 150, description: 'Shooting under pressure' }
    ]
  },
  {
    id: 7,
    name: 'Strength',
    emoji: '💪',
    drills: [
      { name: '20 Push-ups', reward: 50, description: 'Upper body strength' },
      { name: '25 Lunges', reward: 75, description: 'Leg strength' },
      { name: '15 Plank Hold', reward: 100, description: 'Core stability' },
      { name: '30 Squats', reward: 125, description: 'Lower body power' },
      { name: '10 Pull-ups', reward: 150, description: 'Back and biceps' }
    ]
  }
];

const PRO_TIPS = [
  'Keep your eyes on the goal 🎯',
  'Breathe through the sprint 💨',
  'Stay hydrated between sets 💧',
  'Perfect form over speed 🎯',
  'Rest is part of training 😴',
  'Warm up before every session 🔥',
  'Track your progress daily 📊',
  'Challenge yourself regularly ⚡',
  'Celebrate small victories 🎉',
  'Stay consistent above all 📈'
];

const getRankInfo = (tokens) => {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (tokens >= RANKS[i].minTokens) {
      return RANKS[i];
    }
  }
  return RANKS[0];
};

const getRankProgress = (tokens) => {
  const currentRank = getRankInfo(tokens);
  const currentIndex = RANKS.findIndex(r => r.name === currentRank.name);
  const nextRank = currentIndex < RANKS.length - 1 ? RANKS[currentIndex + 1] : null;
  
  const currentMin = currentRank.minTokens;
  const nextMin = nextRank ? nextRank.minTokens : currentMin;
  const progress = nextRank ? (tokens - currentMin) / (nextMin - currentMin) : 1;
  
  return { progress, nextRank };
};

// Header Component
const Header = ({ tokens, rankInfo }) => (
  <div className="backdrop-blur-md bg-white/10 border-b border-white/20">
    <div className="container mx-auto px-4 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-white">ATHLEX</h1>
          <p className="text-white/60 text-sm hidden sm:block">Your global coach for every sport</p>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full">
            <span>{rankInfo.emoji}</span>
            <span className="text-white font-semibold">{rankInfo.name}</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-orange-400 font-bold text-lg">{tokens.toLocaleString()}</span>
            <span className="text-white/60 text-sm">tokens</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ProgressBar Component
const ProgressBar = ({ tokens }) => {
  const { progress, nextRank } = getRankProgress(tokens);
  
  return (
    <div className="backdrop-blur-md bg-white/5 border-b border-white/10">
      <div className="container mx-auto px-4 py-3">
        <div className="bg-white/10 rounded-full h-2 overflow-hidden">
          <div
            className="bg-orange-500 h-full rounded-full transition-all duration-500 shadow-lg shadow-orange-500/50"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div className="mt-2 text-center">
          <span className="text-white/80 text-sm">
            {Math.round(progress * 100)}% to {nextRank?.name || 'Max Level'}
          </span>
        </div>
      </div>
    </div>
  );
};

// Navigation Component
const Navigation = ({ showProAdvice, setShowProAdvice, isPremium, setIsPremium }) => (
  <div className="backdrop-blur-md bg-white/5 border-b border-white/10">
    <div className="container mx-auto px-4">
      <div className="flex gap-3 overflow-x-auto py-3">
        <button
          className="px-6 py-2 bg-orange-500 text-white rounded-lg font-medium transition-all whitespace-nowrap"
        >
          Home
        </button>
        <button
          onClick={() => setShowProAdvice(true)}
          className="px-6 py-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg font-medium transition-all whitespace-nowrap"
        >
          Pro Advice {isPremium ? '' : '🔒'}
        </button>
        <button
          onClick={() => setIsPremium(!isPremium)}
          className="px-6 py-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg font-medium transition-all whitespace-nowrap"
        >
          {isPremium ? 'Premium ⭐' : 'Get Premium'}
        </button>
      </div>
    </div>
  </div>
);

// SportGrid Component
const SportGrid = ({ sports, currentSport, setCurrentSport, updateActivity, handleCompleteDrill }) => {
  if (currentSport) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8">
          <button
            onClick={() => setCurrentSport(null)}
            className="mb-6 text-white/60 hover:text-white transition-colors flex items-center gap-2"
          >
            ← Back to Sports
          </button>
          
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">{currentSport.emoji}</div>
            <h2 className="text-3xl font-bold text-white mb-2">{currentSport.name} Drills</h2>
          </div>
          
          <div className="space-y-3">
            {currentSport.drills.map((drill, index) => (
              <div
                key={index}
                className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white">{drill.name}</h3>
                    <p className="text-white/60 text-sm">{drill.description}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-orange-400 font-bold">+{drill.reward}</span>
                    <button
                      onClick={() => handleCompleteDrill(drill.reward)}
                      className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors"
                    >
                      Complete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      {sports.map((sport) => (
        <button
          key={sport.id}
          onClick={() => {
            setCurrentSport(sport);
            updateActivity();
          }}
          className="aspect-square backdrop-blur-md bg-white/10 border border-white/20 rounded-xl flex flex-col items-center justify-center hover:scale-105 transition-transform"
        >
          <div className="text-4xl mb-2">{sport.emoji}</div>
          <div className="text-white font-semibold">{sport.name}</div>
        </button>
      ))}
      {[1, 2].map((empty) => (
        <div key={empty} className="aspect-square" />
      ))}
    </div>
  );
};

// AdPopup Component
const AdPopup = ({ showAd, setShowAd, setLastActivity }) => {
  if (!showAd) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 max-w-md w-full text-center">
        <h2 className="text-2xl font-bold text-white mb-4">SPONSORED AD</h2>
        <p className="text-white/60 mb-6">Upgrade to Premium to remove all ads!</p>
        <button
          onClick={() => {
            setShowAd(false);
            setLastActivity(Date.now());
          }}
          className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-bold"
        >
          Close
        </button>
      </div>
    </div>
  );
};

// ProSection Component
const ProSection = ({ showProAdvice, setShowProAdvice, isPremium }) => {
  if (!showProAdvice) return null;

  const handlePremiumUnlock = () => {
    alert('Premium feature coming soon!');
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 max-w-md w-full">
        <h3 className="text-xl font-bold text-white mb-4">Pro Tips</h3>
        {isPremium ? (
          <div className="space-y-3">
            {PRO_TIPS.slice(0, 3).map((tip, index) => (
              <div key={index} className="p-3 bg-white/5 rounded-lg text-white">
                {tip}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-white/60 mb-4">Unlock premium for pro advice</p>
            <button
              onClick={handlePremiumUnlock}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-bold"
            >
              Unlock for £1.99/mo
            </button>
          </div>
        )}
        <button
          onClick={() => setShowProAdvice(false)}
          className="w-full mt-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  );
};

// TokenAnimation Component
const TokenAnimation = ({ showTokenAnimation, reward }) => {
  if (!showTokenAnimation) return null;

  return (
    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
      <div className="text-6xl font-bold text-orange-400 animate-bounce">
        +{reward}!
      </div>
    </div>
  );
};

// Main App Component
export default function App() {
  const [tokens, setTokens] = useState(1250);
  const [isPremium, setIsPremium] = useState(false);
  const [lastActivity, setLastActivity] = useState(Date.now());
  const [showAd, setShowAd] = useState(false);
  const [currentSport, setCurrentSport] = useState(null);
  const [showProAdvice, setShowProAdvice] = useState(false);
  const [showTokenAnimation, setShowTokenAnimation] = useState(false);
  const [lastReward, setLastReward] = useState(0);

  // Idle timer for ads
  useEffect(() => {
    if (isPremium) return;

    const interval = setInterval(() => {
      if (Date.now() - lastActivity > 180000) { // 3 minutes
        setShowAd(true);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [lastActivity, isPremium]);

  const updateActivity = () => {
    setLastActivity(Date.now());
  };

  const handleCompleteDrill = (reward) => {
    setTokens(prev => prev + reward);
    setLastReward(reward);
    updateActivity();
    setShowTokenAnimation(true);
    setTimeout(() => {
      setShowTokenAnimation(false);
    }, 1500);
  };

  const rankInfo = getRankInfo(tokens);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900">
      <TokenAnimation showTokenAnimation={showTokenAnimation} reward={lastReward} />
      <Header tokens={tokens} rankInfo={rankInfo} />
      <ProgressBar tokens={tokens} />
      <Navigation 
        showProAdvice={showProAdvice} 
        setShowProAdvice={setShowProAdvice} 
        isPremium={isPremium} 
        setIsPremium={setIsPremium} 
      />
      <AdPopup showAd={showAd} setShowAd={setShowAd} setLastActivity={setLastActivity} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <SportGrid 
            sports={SPORTS}
            currentSport={currentSport}
            setCurrentSport={setCurrentSport}
            updateActivity={updateActivity}
            handleCompleteDrill={handleCompleteDrill}
          />
        </div>
      </div>
      
      <ProSection showProAdvice={showProAdvice} setShowProAdvice={setShowProAdvice} isPremium={isPremium} />
    </div>
  );
}



