
import React from 'react';
import { 
  FileText, 
  ShieldCheck, 
  Layers, 
  Smartphone, 
  Database,
  Search,
  CheckCircle,
  Layout
} from 'lucide-react';

const ProjectSpecs: React.FC = () => {
  return (
    <div className="space-y-8 pb-10">
      <header className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold text-slate-900">Project Plan & Specifications</h1>
        <p className="text-slate-500 mt-2">Technical documentation and roadmap for ResiliencePath.</p>
      </header>

      {/* Scope Document */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
            <FileText size={24} />
          </div>
          <h2 className="text-2xl font-bold">Project Scope</h2>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-4">
          <div>
            <h3 className="font-bold text-slate-800">Objectives</h3>
            <ul className="list-disc list-inside text-slate-600 mt-2 space-y-1 text-sm">
              <li>Empower users to track and maintain streaks of habit-free days.</li>
              <li>Provide instant, AI-driven psychological tools during moments of intense urge.</li>
              <li>Maintain a strict privacy-first environment (Zero-Knowledge principles).</li>
              <li>Foster anonymous community support to reduce isolation.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-800">User Stories</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div className="p-4 bg-slate-50 rounded-xl text-xs text-slate-600 italic">
                "As a user, I want to see my streak milestones so I feel a sense of achievement and momentum."
              </div>
              <div className="p-4 bg-slate-50 rounded-xl text-xs text-slate-600 italic">
                "As a user, I want a discreet UI so I can use the app in public without revealing the specific habit I'm overcoming."
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
            <Layers size={24} />
          </div>
          <h2 className="text-2xl font-bold">Technology Stack</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4 text-indigo-600">
              <Layout size={20} />
              <h3 className="font-bold">Frontend</h3>
            </div>
            <ul className="text-xs text-slate-600 space-y-2">
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-500" /> React 18+ & TypeScript</li>
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-500" /> Tailwind CSS (Styling)</li>
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-500" /> Lucide Icons</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4 text-orange-600">
              <Database size={20} />
              <h3 className="font-bold">Intelligence</h3>
            </div>
            <ul className="text-xs text-slate-600 space-y-2">
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-500" /> Gemini-3-Flash (Affirmations)</li>
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-500" /> Gemini-3-Pro (Deep Advice)</li>
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-500" /> Grounding Tool via AI</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4 text-rose-600">
              <ShieldCheck size={20} />
              <h3 className="font-bold">Security</h3>
            </div>
            <ul className="text-xs text-slate-600 space-y-2">
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-500" /> E2EE Data Storage</li>
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-500" /> Anonymous Identifiers</li>
              <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-500" /> Local Persistence Option</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
            <Smartphone size={24} />
          </div>
          <h2 className="text-2xl font-bold">Implementation Roadmap</h2>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
           <div className="relative border-l-2 border-slate-100 ml-3 space-y-8">
              <div className="ml-6 relative">
                <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-indigo-600"></div>
                <h4 className="font-bold">Phase 1: Foundation (Week 1-2)</h4>
                <p className="text-xs text-slate-500">MVP Streak tracking, local storage setup, and core UI layout.</p>
              </div>
              <div className="ml-6 relative">
                <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-slate-300"></div>
                <h4 className="font-bold">Phase 2: Intelligence (Week 3-4)</h4>
                <p className="text-xs text-slate-500">Gemini API integration for personalized coaching and emergency tools.</p>
              </div>
              <div className="ml-6 relative">
                <div className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-slate-300"></div>
                <h4 className="font-bold">Phase 3: Community & Social (Week 5-6)</h4>
                <p className="text-xs text-slate-500">Secure forum backend, anonymity controls, and moderation bots.</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectSpecs;
