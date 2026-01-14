import { useState } from 'react';
import { 
  Search, GitBranch, FileCode, Star, GitFork, 
  ExternalLink, Loader2, AlertCircle, TrendingUp, 
  ShieldCheck, CheckCircle2, BookOpen, Clock, Activity 
} from 'lucide-react';

// Define the data structure to match your FastAPI backend
interface RepoSummary {
  name: string;
  owner: string;
  description: string;
  stars: number;
  forks: number;
  watchers: number;
  issues: number;
  language: string | null;
  url: string;
  created_at: string;
  updated_at: string;
  size: number;
  languages: Record<string, number>;
  ai_analysis: {
    purpose: string;
    tech_stack: string;
    features: string[];
    insights: string;
  };
  audit: {
    score: string;
    findings: string[];
    pro_tip: string;
  };
}

export default function App() {
  const [repoUrl, setRepoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [summary, setSummary] = useState<RepoSummary | null>(null);

  const analyzeRepository = async () => {
    setError('');
    setSummary(null);
    if (!repoUrl.includes('github.com')) {
      setError('Invalid GitHub URL. Please use format: https://github.com/owner/repo');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repo_url: repoUrl }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to analyze repository');
      }

      const data = await response.json();
      setSummary(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Backend connection failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-20 font-sans">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GitBranch className="w-12 h-12 text-purple-600" />
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">GitSummary AI</h1>
          </div>
          <p className="text-xl text-slate-600">Advanced AI auditing for GitHub repositories</p>
        </div>

        {/* Search Interface */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 mb-8 border border-white shadow-xl">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                placeholder="https://github.com/username/repository"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && analyzeRepository()}
              />
            </div>
            <button
              onClick={analyzeRepository}
              disabled={loading || !repoUrl}
              className="px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-black flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 shadow-lg shadow-purple-200 transition-all"
            >
              {loading ? <><Loader2 className="animate-spin" /> Analyzing...</> : <><Search /> Analyze</>}
            </button>
          </div>
          {error && (
            <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-2 border border-red-100 animate-pulse">
              <AlertCircle size={18} /> {error}
            </div>
          )}
        </div>

        {summary && (
          <div className="space-y-6 animate-in fade-in duration-700">
            
            {/* 1. Repository Info & Header */}
            <div className="bg-white/90 rounded-2xl p-8 border border-white shadow-lg">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-black text-slate-900">{summary.name}</h2>
                  <p className="text-slate-600 text-lg leading-relaxed italic">"{summary.description}"</p>
                </div>
                <a href={summary.url} target="_blank" rel="noreferrer" className="p-3 bg-purple-50 text-purple-600 rounded-full hover:bg-purple-100 transition-all">
                  <ExternalLink />
                </a>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: <Star />, val: summary.stars, label: 'Stars', color: 'text-yellow-500' },
                  { icon: <GitFork />, val: summary.forks, label: 'Forks', color: 'text-blue-500' },
                  { icon: <FileCode />, val: summary.language || 'N/A', label: 'Language', color: 'text-green-500' },
                  { icon: <TrendingUp />, val: summary.watchers, label: 'Watchers', color: 'text-pink-500' }
                ].map((s, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                    <div className={`flex items-center gap-2 ${s.color} font-bold mb-1`}>
                      {s.icon} {s.val.toLocaleString()}
                    </div>
                    <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Security Audit (With Elaborated Criteria) */}
            <div className="bg-white/95 rounded-2xl p-8 border-2 border-purple-200 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 text-purple-600"><ShieldCheck size={140} /></div>
              <div className="flex items-center gap-3 mb-8 relative">
                <div className="p-2 bg-purple-100 rounded-lg"><ShieldCheck className="text-purple-600" /></div>
                <h3 className="text-2xl font-black text-slate-800">AI Health & Security Audit</h3>
              </div>

              <div className="grid md:grid-cols-3 gap-8 relative">
                {/* Score Circular UI */}
                <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100 h-fit">
                  <div className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
                    {summary.audit?.score || "85"}
                  </div>
                  <p className="mt-2 text-purple-400 font-bold uppercase tracking-widest text-[10px]">Overall Health</p>
                </div>

                <div className="md:col-span-2 space-y-6">
                  {/* Detailed Audit Breakdown */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { icon: <ShieldCheck />, label: 'Security', desc: 'Scan for leaked secrets', color: 'text-purple-500' },
                      { icon: <BookOpen />, label: 'Docs', desc: 'README & setup quality', color: 'text-blue-500' },
                      { icon: <Activity />, label: 'Engagement', desc: 'Fork-to-Star healthy ratio', color: 'text-green-500' },
                      { icon: <Clock />, label: 'Freshness', desc: 'Commit & update frequency', color: 'text-pink-500' }
                    ].map((c, i) => (
                      <div key={i} className="p-3 bg-slate-50/50 rounded-xl flex items-center gap-3 border border-slate-100">
                        <div className={c.color}>{c.icon}</div>
                        <div>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{c.label}</p>
                          <p className="text-[11px] font-bold text-slate-600">{c.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Specific Audit Findings */}
                  <div className="space-y-2">
                    {summary.audit?.findings?.map((f, i) => (
                      <div key={i} className="flex gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100 text-sm font-bold text-slate-700">
                        <CheckCircle2 className="text-green-500 shrink-0" size={18} /> {f}
                      </div>
                    ))}
                  </div>

                  {/* Pro Tip */}
                  <div className="mt-4 p-4 bg-purple-600 text-white rounded-xl shadow-lg">
                    <p className="font-bold text-[10px] uppercase tracking-widest opacity-80 mb-1 text-purple-100">Recommendation:</p>
                    <p className="font-bold text-sm">{summary.audit?.pro_tip}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. AI Analysis Grid: Purpose & Granular Tech Stack */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Purpose Card */}
              <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-md">
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">🎯 Purpose</h3>
                <p className="text-slate-600 leading-relaxed font-medium">{summary.ai_analysis?.purpose}</p>
              </div>

              {/* NEW: Tech Stack Badge System */}
              <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-md">
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">🛠️ Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {summary.ai_analysis?.tech_stack?.split(',').map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 bg-gradient-to-r from-purple-50 to-pink-50 text-purple-600 border border-purple-100 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform"
                    >
                      {tech.trim()}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-[11px] text-slate-400 italic">AI-detected frameworks, libraries, and infrastructure tools.</p>
              </div>
            </div>

            {/* 4. Language Distribution Progress Bars */}
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-md">
              <h3 className="text-xl font-bold text-slate-800 mb-6 font-mono">📊 Code Distribution</h3>
              <div className="space-y-5">
                {Object.entries(summary.languages)
                  .sort((a, b) => (b[1] as number) - (a[1] as number))
                  .map(([lang, bytes]) => {
                    const total = Object.values(summary.languages).reduce((a, b) => (a as number) + (b as number), 0) as number;
                    const pct = (((bytes as number) / total) * 100).toFixed(1);
                    return (
                      <div key={lang}>
                        <div className="flex justify-between text-[10px] font-black uppercase text-slate-500 mb-2 tracking-widest">
                          <span>{lang}</span><span>{pct}%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden shadow-inner">
                          <div 
                            className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-1000 ease-out" 
                            style={{ width: `${pct}%` }} 
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}