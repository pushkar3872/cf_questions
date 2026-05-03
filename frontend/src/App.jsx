import React, { useState } from 'react';
import axios from 'axios';
import { Search, Download, Loader2, Trophy, AlertCircle, ExternalLink } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

function App() {
  const [handle, setHandle] = useState('baller');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!handle) return;

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await axios.get(`${API_BASE_URL}/api/stats/${handle}`);
      if (response.data.success) {
        setResults(response.data);
      } else {
        setError(response.data.message || 'Failed to fetch user stats');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Server error. Make sure the backend is running at http://localhost:5000');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-[#0a0f1d] text-slate-100 selection:bg-blue-500/30">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl w-full px-4 py-12 space-y-12 animate-fade-in">
        {/* Header Section */}
        <header className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-2">
            <Trophy className="w-3 h-3" /> Codeforces Analytics
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-200 to-slate-400">
              Problem Archivist
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Transform your competitive programming journey into organized, downloadable PDF collections.
          </p>
        </header>

        {/* Input Card */}
        <div className="glass-morphism p-1 rounded-[2.5rem] shadow-2xl shadow-blue-900/10">
          <div className="bg-[#0f172a]/80 backdrop-blur-xl rounded-[2.25rem] p-8 space-y-6 border border-white/5">
            <form onSubmit={handleGenerate} className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="Enter Codeforces Handle..."
                    className="w-full bg-[#1e293b]/50 border border-slate-700/50 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-blue-500/50 focus:border-transparent outline-none transition-all text-lg font-medium placeholder:text-slate-600"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-500 active:scale-95 disabled:opacity-50 disabled:scale-100 text-white font-bold py-4 px-10 rounded-xl transition-all flex items-center justify-center gap-3 text-lg shadow-xl shadow-blue-600/20"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    'Generate Collection'
                  )}
                </button>
              </div>
            </form>

            {error && (
              <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 animate-fade-in">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <span className="font-bold block">Something went wrong</span>
                  {error}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Dashboard */}
        {results && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-2 h-8 bg-blue-600 rounded-full" />
                Results for <span className="text-blue-400">{results.handle}</span>
              </h2>
              <div className="text-slate-500 text-sm font-medium">
                Target Ratings: 800 - 2500
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(results.stats).map(([rating, count], index) => (
                <div 
                  key={rating} 
                  className="group relative bg-[#1e293b]/30 border border-white/5 rounded-3xl p-6 hover:bg-[#1e293b]/50 transition-all hover:-translate-y-1"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-400">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-black text-white">{rating}</div>
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Rating Level</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400 font-medium">Solved Count</span>
                      <span className="text-white font-bold px-2 py-0.5 bg-slate-800 rounded-md">
                        {count}
                      </span>
                    </div>

                    {count > 0 ? (
                      <a
                        href={`${API_BASE_URL}/api/download/${results.handle}/${rating}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn flex items-center justify-center gap-2 w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all font-bold shadow-lg shadow-blue-900/20"
                      >
                        <Download className="w-5 h-5 group-hover/btn:translate-y-0.5 transition-transform" />
                        Get PDF
                      </a>
                    ) : (
                      <div className="w-full py-3 bg-slate-800/50 text-slate-500 rounded-xl flex items-center justify-center gap-2 italic text-sm font-medium border border-white/5">
                        No submissions found
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="pt-12 text-center space-y-4">
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-slate-700 to-transparent mx-auto" />
          <div className="text-slate-500 text-sm font-medium">
            Generated PDFs include clickable links to the official problemset.
          </div>
          <div className="flex justify-center gap-6 text-slate-600 font-bold text-xs uppercase tracking-widest">
            <a href="https://codeforces.com" target="_blank" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">
              Codeforces <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
