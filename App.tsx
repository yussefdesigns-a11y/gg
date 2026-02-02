
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import EmergencyHub from './components/EmergencyHub';
import ProjectSpecs from './components/ProjectSpecs';
import { UserStats, View } from './types';
import { INITIAL_MILESTONES } from './constants';
import { 
  Users, 
  BookOpen, 
  Calendar as CalendarIcon, 
  MessageSquare,
  ShieldAlert
} from 'lucide-react';

const STORAGE_KEY = 'resilience_path_data';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      currentStreak: 0,
      longestStreak: 0,
      totalDays: 0,
      startDate: new Date().toISOString(),
      milestones: INITIAL_MILESTONES
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  }, [stats]);

  const handleCheckIn = () => {
    setStats(prev => {
      const newStreak = prev.currentStreak + 1;
      const newLongest = Math.max(newStreak, prev.longestStreak);
      const newMilestones = prev.milestones.map(m => {
        if (m.days <= newStreak && !m.achieved) {
          return { ...m, achieved: true, dateReached: new Date().toISOString() };
        }
        return m;
      });
      
      return {
        ...prev,
        currentStreak: newStreak,
        longestStreak: newLongest,
        totalDays: prev.totalDays + 1,
        milestones: newMilestones
      };
    });
    alert("Daily Check-in Successful! Keep going.");
  };

  const handleRelapse = () => {
    const confirmed = window.confirm("It's okay. Resilience is about starting again. Would you like to reset your current streak?");
    if (confirmed) {
      setStats(prev => ({
        ...prev,
        currentStreak: 0
      }));
      setActiveView('emergency');
    }
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard stats={stats} onCheckIn={handleCheckIn} onRelapse={handleRelapse} />;
      case 'emergency':
        return <EmergencyHub />;
      case 'calendar':
        return (
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center space-y-6">
            <CalendarIcon size={64} className="text-slate-200 mx-auto" />
            <h2 className="text-2xl font-bold">Streak Calendar</h2>
            <div className="grid grid-cols-7 gap-2 max-w-md mx-auto">
              {Array.from({ length: 31 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`aspect-square rounded-lg flex items-center justify-center text-xs font-bold border ${
                    i < stats.currentStreak 
                      ? 'bg-emerald-500 border-emerald-600 text-white' 
                      : 'bg-slate-50 border-slate-200 text-slate-300'
                  }`}
                >
                  {i + 1}
                </div>
              ))}
            </div>
            <p className="text-slate-500 text-sm">Visualizing the last 30 days of progress.</p>
          </div>
        );
      case 'resources':
        return (
          <div className="space-y-6">
             <header className="flex items-center gap-3">
              <BookOpen className="text-indigo-600" />
              <h2 className="text-2xl font-bold">Content Library</h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['The Neuro-Chemistry of Habits', 'Coping with Withdrawal', 'Social Environments & Recovery', 'The Power of "Yet"'].map((title, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer">
                  <h3 className="font-bold text-slate-800 mb-2">{title}</h3>
                  <p className="text-sm text-slate-500">Explore expert-backed insights into long-term behavioral change...</p>
                  <button className="mt-4 text-xs font-bold text-indigo-600 uppercase tracking-widest">Read Article</button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'community':
        return (
          <div className="space-y-6">
            <header className="flex items-center gap-3">
              <Users className="text-indigo-600" />
              <h2 className="text-2xl font-bold">Peer Support Forum</h2>
            </header>
            <div className="space-y-4">
              {[
                { author: 'User_442', title: 'Struggling with Day 4', text: 'Any advice for the first week?', comments: 12 },
                { author: 'Quiet_Mind', title: 'Celebrating 1 month!', text: 'Never thought I would get here. Keep pushing everyone.', comments: 24 }
              ].map((post, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">?</div>
                    <span className="text-xs font-medium text-slate-400">{post.author}</span>
                  </div>
                  <h3 className="font-bold text-slate-800">{post.title}</h3>
                  <p className="text-sm text-slate-600 mt-2">{post.text}</p>
                  <div className="mt-4 flex items-center gap-4 text-slate-400">
                    <button className="flex items-center gap-1 text-xs"><MessageSquare size={14} /> {post.comments} Comments</button>
                    <button className="text-xs">Helpful?</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'specs':
        return <ProjectSpecs />;
      default:
        return <Dashboard stats={stats} onCheckIn={handleCheckIn} onRelapse={handleRelapse} />;
    }
  };

  return (
    <Layout 
      activeView={activeView} 
      onViewChange={setActiveView} 
      streak={stats.currentStreak}
    >
      {renderView()}
    </Layout>
  );
};

export default App;
