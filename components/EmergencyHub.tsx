
import React, { useState, useEffect, useRef } from 'react';
import { geminiService } from '../services/geminiService';
import { DIVERSION_TASKS } from '../constants';
import { 
  Timer, 
  Brain, 
  Gamepad2, 
  Lightbulb, 
  RefreshCcw,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

const EmergencyHub: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'timer' | 'grounding' | 'task' | 'none'>('none');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [groundingText, setGroundingText] = useState('');
  const [currentTask, setCurrentTask] = useState('');
  const [isUrgePasssed, setIsUrgePassed] = useState(false);
  
  // Use any to avoid 'NodeJS' namespace issues in browser environment for setInterval return type
  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (isTimerRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsUrgePassed(true);
      setIsTimerRunning(false);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isTimerRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const startUrgeTimer = () => {
    setTimeLeft(300);
    setIsTimerRunning(true);
    setIsUrgePassed(false);
    setActiveMode('timer');
  };

  const loadGrounding = async () => {
    setGroundingText('Connecting to AI companion...');
    setActiveMode('grounding');
    const text = await geminiService.getEmergencyGrounding();
    setGroundingText(text);
  };

  const getRandomTask = () => {
    const task = DIVERSION_TASKS[Math.floor(Math.random() * DIVERSION_TASKS.length)];
    setCurrentTask(task);
    setActiveMode('task');
  };

  return (
    <div className="space-y-6">
      <header className="text-center space-y-2">
        <h2 className="text-3xl font-extrabold text-slate-800 flex items-center justify-center gap-3">
          <AlertTriangle className="text-rose-500" />
          The Emergency Hub
        </h2>
        <p className="text-slate-500 max-w-lg mx-auto italic serif">
          Stop. Breathe. Choose a tool below to weather the wave. Urges usually peak and pass within 10-15 minutes.
        </p>
      </header>

      {isUrgePasssed && (
        <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-6 text-center animate-bounce">
          <CheckCircle2 size={48} className="text-emerald-500 mx-auto mb-2" />
          <h3 className="text-xl font-bold text-emerald-800">You did it!</h3>
          <p className="text-emerald-600">The timer has passed. How do you feel now? Usually, the sharpest part of the urge has receded.</p>
          <button 
            onClick={() => {setIsUrgePassed(false); setActiveMode('none');}}
            className="mt-4 text-emerald-700 font-bold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Timer Card */}
        <div className={`bg-white p-6 rounded-2xl shadow-lg border-2 transition-all ${activeMode === 'timer' ? 'border-indigo-500 scale-105' : 'border-slate-100 hover:border-indigo-200'}`}>
          <Timer className="text-indigo-600 mb-4" size={32} />
          <h3 className="text-xl font-bold mb-2">Urge Timer</h3>
          <p className="text-sm text-slate-500 mb-6">Commit to 5 minutes of stillness. Don't act until the timer hits zero.</p>
          
          {activeMode === 'timer' ? (
            <div className="text-center">
              <div className="text-5xl font-mono font-bold text-indigo-600 mb-4">
                {formatTime(timeLeft)}
              </div>
              <button 
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className="w-full py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium"
              >
                {isTimerRunning ? 'Pause' : 'Resume'}
              </button>
            </div>
          ) : (
            <button 
              onClick={startUrgeTimer}
              className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-md shadow-indigo-100 hover:bg-indigo-700 transition-colors"
            >
              Start 5-Min Timer
            </button>
          )}
        </div>

        {/* AI Grounding Card */}
        <div className={`bg-white p-6 rounded-2xl shadow-lg border-2 transition-all ${activeMode === 'grounding' ? 'border-teal-500 scale-105' : 'border-slate-100 hover:border-teal-200'}`}>
          <Brain className="text-teal-600 mb-4" size={32} />
          <h3 className="text-xl font-bold mb-2">Mindful Grounding</h3>
          <p className="text-sm text-slate-500 mb-6">Let our AI guide you through a sensory exercise to reconnect with the present.</p>
          
          {activeMode === 'grounding' ? (
            <div className="space-y-4">
              <div className="p-4 bg-teal-50 rounded-xl text-teal-800 text-sm italic serif leading-relaxed min-h-[100px]">
                {groundingText}
              </div>
              <button 
                onClick={loadGrounding}
                className="w-full flex items-center justify-center gap-2 py-2 text-teal-600 font-bold hover:bg-teal-50 rounded-lg"
              >
                <RefreshCcw size={16} /> New Grounding
              </button>
            </div>
          ) : (
            <button 
              onClick={loadGrounding}
              className="w-full py-3 bg-teal-600 text-white rounded-xl font-bold shadow-md shadow-teal-100 hover:bg-teal-700 transition-colors"
            >
              Start Grounding
            </button>
          )}
        </div>

        {/* Quick Diversion Card */}
        <div className={`bg-white p-6 rounded-2xl shadow-lg border-2 transition-all ${activeMode === 'task' ? 'border-orange-500 scale-105' : 'border-slate-100 hover:border-orange-200'}`}>
          <Gamepad2 className="text-orange-600 mb-4" size={32} />
          <h3 className="text-xl font-bold mb-2">Instant Diversion</h3>
          <p className="text-sm text-slate-500 mb-6">Get a random healthy task to do right now to distract your mind.</p>
          
          {activeMode === 'task' ? (
            <div className="space-y-4 text-center">
              <div className="p-4 bg-orange-50 rounded-xl text-orange-800 font-bold text-lg">
                {currentTask}
              </div>
              <button 
                onClick={getRandomTask}
                className="w-full flex items-center justify-center gap-2 py-2 text-orange-600 font-bold hover:bg-orange-50 rounded-lg"
              >
                <Lightbulb size={16} /> Another Idea
              </button>
            </div>
          ) : (
            <button 
              onClick={getRandomTask}
              className="w-full py-3 bg-orange-600 text-white rounded-xl font-bold shadow-md shadow-orange-100 hover:bg-orange-700 transition-colors"
            >
              Get Random Task
            </button>
          )}
        </div>
      </div>

      <section className="mt-8 bg-slate-800 rounded-3xl p-8 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-xl font-bold mb-4">Why use these tools?</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            The neuro-circuitry responsible for habits is fast and automatic. The circuitry for conscious choice is slower. 
            By delaying action even by 5 minutes, you give your prefrontal cortex time to "come back online" and re-evaluate your long-term goals versus immediate pleasure.
          </p>
        </div>
      </section>
    </div>
  );
};

export default EmergencyHub;
