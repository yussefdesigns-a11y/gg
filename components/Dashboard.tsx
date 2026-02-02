
import React, { useState, useEffect } from 'react';
import { UserStats, Milestone } from '../types';
import { geminiService } from '../services/geminiService';
import { 
  Trophy, 
  Target, 
  Calendar as CalendarIcon, 
  ChevronRight, 
  Sparkles,
  RefreshCw,
  BookOpen
} from 'lucide-react';

interface DashboardProps {
  stats: UserStats;
  onCheckIn: () => void;
  onRelapse: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, onCheckIn, onRelapse }) => {
  const [affirmation, setAffirmation] = useState<string>('Loading your daily wisdom...');
  const [loadingAffirmation, setLoadingAffirmation] = useState(false);

  const fetchAffirmation = async () => {
    setLoadingAffirmation(true);
    const text = await geminiService.getDailyAffirmation(stats.currentStreak);
    setAffirmation(text);
    setLoadingAffirmation(false);
  };

  useEffect(() => {
    fetchAffirmation();
  }, [stats.currentStreak]);

  const nextMilestone = stats.milestones.find(m => !m.achieved);

  return (
    <div className="space-y-6">
      {/* Welcome & Affirmation */}
      <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-slate-800">Hello, Friend</h2>
            <p className="text-slate-500 mt-1 italic serif text-lg leading-relaxed relative">
              "{affirmation}"
              <button 
                onClick={fetchAffirmation}
                className="ml-2 inline-flex items-center text-indigo-400 hover:text-indigo-600 transition-colors"
                title="Refresh affirmation"
              >
                <RefreshCw size={14} className={loadingAffirmation ? 'animate-spin' : ''} />
              </button>
            </p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={onCheckIn}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-200 flex items-center gap-2"
            >
              <Sparkles size={18} />
              Daily Check-in
            </button>
          </div>
        </div>
      </section>

      {/* Quick Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center">
            <CalendarIcon size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Current Streak</p>
            <p className="text-2xl font-bold text-slate-800">{stats.currentStreak} Days</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center">
            <Trophy size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Personal Best</p>
            <p className="text-2xl font-bold text-slate-800">{stats.longestStreak} Days</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Total Progress</p>
            <p className="text-2xl font-bold text-slate-800">{stats.totalDays} Total Days</p>
          </div>
        </div>
      </section>

      {/* Milestone & Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Trophy size={20} className="text-amber-500" />
            Active Milestones
          </h3>
          <div className="space-y-4">
            {nextMilestone ? (
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-slate-700">{nextMilestone.title}</span>
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide">Next Goal</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min((stats.currentStreak / nextMilestone.days) * 100, 100)}%` }}
                  ></div>
                </div>
                <p className="mt-2 text-sm text-slate-500">
                  {nextMilestone.days - stats.currentStreak} days left to reach this milestone.
                </p>
              </div>
            ) : (
              <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl">
                All pre-defined milestones reached! You are an inspiration.
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-3 mt-4">
              {stats.milestones.slice(0, 4).map(m => (
                <div 
                  key={m.id} 
                  className={`p-3 rounded-lg flex items-center gap-2 border ${
                    m.achieved 
                    ? 'bg-amber-50 border-amber-200 text-amber-700' 
                    : 'bg-white border-slate-200 text-slate-400 opacity-60'
                  }`}
                >
                  <Trophy size={14} />
                  <span className="text-xs font-bold">{m.days}D Badge</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <BookOpen size={20} className="text-indigo-500" />
            Personalized Tips
          </h3>
          <div className="space-y-4">
             <div className="flex items-start gap-3 p-3 bg-indigo-50 rounded-xl group hover:bg-indigo-100 transition-colors cursor-pointer">
              <div className="w-8 h-8 flex-shrink-0 bg-white rounded-lg flex items-center justify-center text-indigo-600 font-bold shadow-sm">1</div>
              <div>
                <h4 className="font-semibold text-slate-800">Identify Triggers</h4>
                <p className="text-xs text-slate-500">Keep a log of when urges hit hardest to predict and prepare.</p>
              </div>
              <ChevronRight size={16} className="ml-auto self-center text-slate-300" />
            </div>
             <div className="flex items-start gap-3 p-3 bg-teal-50 rounded-xl group hover:bg-teal-100 transition-colors cursor-pointer">
              <div className="w-8 h-8 flex-shrink-0 bg-white rounded-lg flex items-center justify-center text-teal-600 font-bold shadow-sm">2</div>
              <div>
                <h4 className="font-semibold text-slate-800">Micro-Wins</h4>
                <p className="text-xs text-slate-500">Surviving 10 minutes of an urge is a huge victory. Celebrate it.</p>
              </div>
              <ChevronRight size={16} className="ml-auto self-center text-slate-300" />
            </div>
          </div>
          <button className="w-full mt-4 py-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
            View full content library
          </button>
        </section>
      </div>

      <section className="bg-rose-50 border border-rose-100 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-rose-800 font-bold">Having a rough day?</h3>
          <p className="text-rose-600 text-sm">Honesty is the first step to resilience. If you slipped, we're here to help you reset without judgment.</p>
        </div>
        <button 
          onClick={onRelapse}
          className="px-6 py-2 bg-white text-rose-600 border border-rose-200 hover:bg-rose-100 rounded-xl font-bold transition-all text-sm whitespace-nowrap"
        >
          I had a relapse
        </button>
      </section>
    </div>
  );
};

export default Dashboard;
