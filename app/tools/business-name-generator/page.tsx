'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  ChevronRight, 
  Copy, 
  Check,
  RefreshCw,
  Building2,
  Tags,
  Globe,
  Palette,
  ArrowRight,
  Info,
  Loader2,
  Terminal,
  Search
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';
import { generateBusinessNames } from '@/lib/gemini';

export default function BusinessNameGeneratorPage() {
  const tool = toolsData.find(t => t.slug === 'business-name-generator')!;
  
  const [industry, setIndustry] = useState('');
  const [keywords, setKeywords] = useState('');
  const [style, setStyle] = useState('Modern');
  const [language, setLanguage] = useState('English');
  const [results, setResults] = useState<{ name: string; tagline: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copyIndex, setCopyIndex] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!industry || !keywords) {
      setError("Please fill in both industry and keywords.");
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      const names = await generateBusinessNames(industry, keywords, style, language);
      setResults(names);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopyIndex(idx);
    setTimeout(() => setCopyIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/tools" className="hover:text-primary transition-colors">Tools</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 uppercase">AI Business Name Generator</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-12 space-y-8">
            <div className="space-y-4 text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-full text-xs font-black uppercase tracking-widest animate-bounce">
                <Sparkles className="w-4 h-4" /> AI Powered
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight font-plus-jakarta italic">
                Brand Genesis
              </h1>
              <p className="text-slate-500 text-xl leading-relaxed">
                Unlock 100+ creative business names in seconds. Our Gemini AI analyzes your industry and keywords to find the perfect identity.
              </p>
            </div>

            <AdUnit variant="banner" slot="tool-top-banner" />

            {/* Input Dashboard */}
            <div className="bg-white rounded-[3.5rem] border border-slate-200 shadow-2xl p-8 md:p-16 grid grid-cols-1 lg:grid-cols-2 gap-16 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
               
               <div className="space-y-10 relative">
                  <div className="space-y-6">
                    <div className="space-y-4">
                       <label className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-primary" /> Industry / Type
                       </label>
                       <input 
                         type="text" 
                         placeholder="e.g. Digital Marketing, Sushi Restaurant, SaaS"
                         value={industry}
                         onChange={(e) => setIndustry(e.target.value)}
                         className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 text-lg focus:border-primary focus:bg-white outline-none transition-all shadow-inner"
                       />
                    </div>

                    <div className="space-y-4">
                       <label className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                          <Tags className="w-4 h-4 text-primary" /> Core Keywords
                       </label>
                       <input 
                         type="text" 
                         placeholder="e.g. fast, reliable, tech, global"
                         value={keywords}
                         onChange={(e) => setKeywords(e.target.value)}
                         className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 text-lg focus:border-primary focus:bg-white outline-none transition-all shadow-inner"
                       />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                       <label className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                          <Palette className="w-4 h-4 text-primary" /> Brand Style
                       </label>
                       <select 
                         value={style}
                         onChange={(e) => setStyle(e.target.value)}
                         className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 text-sm font-bold focus:border-primary outline-none appearance-none"
                       >
                          {['Modern', 'Traditional', 'Creative', 'Professional', 'Playful', 'Brutalist'].map(s => <option key={s} value={s}>{s}</option>)}
                       </select>
                    </div>
                    <div className="space-y-4">
                       <label className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                          <Globe className="w-4 h-4 text-primary" /> Language
                       </label>
                       <select 
                         value={language}
                         onChange={(e) => setLanguage(e.target.value)}
                         className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 text-sm font-bold focus:border-primary outline-none appearance-none"
                       >
                          {['English', 'Hindi', 'Bilingual'].map(l => <option key={l} value={l}>{l}</option>)}
                       </select>
                    </div>
                  </div>

                  <button 
                    onClick={handleGenerate}
                    disabled={isLoading}
                    className="w-full bg-primary text-white py-6 rounded-3xl text-lg font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-4 group disabled:opacity-50 disabled:translate-y-0"
                  >
                    {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />}
                    {isLoading ? "Generating Identities..." : "Generate Names"}
                  </button>

                  {error && (
                    <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold border border-red-100 flex items-center gap-3">
                       <span className="w-2 h-2 bg-red-600 rounded-full animate-ping" /> {error}
                    </div>
                  )}
               </div>

               <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white flex flex-col justify-between shadow-inner">
                  {results.length > 0 ? (
                    <div className="space-y-6 overflow-y-auto max-h-[600px] pr-4 custom-scrollbar">
                       {results.map((item, idx) => (
                         <div key={idx} className="group p-6 bg-white/5 border border-white/10 rounded-3xl space-y-3 hover:bg-white/10 transition-all relative">
                            <div className="flex items-center justify-between">
                               <h3 className="text-2xl font-black text-accent tracking-tight">{item.name}</h3>
                               <button 
                                 onClick={() => copyToClipboard(item.name, idx)}
                                 className={cn("p-2 rounded-xl transition-all", copyIndex === idx ? "bg-accent text-slate-900" : "bg-white/10 text-white/40 hover:text-white")}
                               >
                                  {copyIndex === idx ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                               </button>
                            </div>
                            <p className="text-sm text-slate-400 italic">"{item.tagline}"</p>
                            <div className="flex gap-4 pt-2">
                               <div className="flex items-center gap-1.5 text-[10px] font-bold text-white/30 uppercase tracking-widest">
                                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Domain Available*
                               </div>
                               <a 
                                 href={`https://www.namecheap.com/domains/registration/results/?domain=${item.name.toLowerCase().replace(/\s+/g, '')}.com`}
                                 target="_blank"
                                 className="text-[10px] font-black text-accent hover:underline flex items-center gap-1 uppercase tracking-widest"
                               >
                                  Check <Search className="w-3 h-3" />
                               </a>
                            </div>
                         </div>
                       ))}
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 opacity-40">
                       <Terminal className="w-16 h-16 text-white" />
                       <div className="space-y-2">
                          <p className="text-sm font-bold uppercase tracking-[0.3em]">AI Engine Idle</p>
                          <p className="text-xs text-white/50 px-12">Waiting for input to synthesize your brand future.</p>
                       </div>
                    </div>
                  )}
                  
                  {results.length > 0 && (
                     <button 
                       onClick={() => { setResults([]); handleGenerate(); }}
                       className="mt-8 w-full py-4 bg-white/10 text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl hover:bg-white/20 transition-all border border-white/10"
                     >
                        Regenerate Variation
                     </button>
                  )}
               </div>
            </div>

            <AdUnit variant="banner" slot="tool-bottom-banner" />

            {/* AI Context Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12">
               <div className="bg-white rounded-3xl border border-slate-200 p-10 space-y-6">
                  <h3 className="text-xl font-bold text-slate-900 border-l-4 border-primary pl-4">How it Works</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Our generator uses Google's latest **Gemini Pro 1.5** model to understand the semantic meaning underlying your industry and keywords. Unlike standard database-driven generators, ours "hallucinates" creative combinations specifically for your brand mood.
                  </p>
                  <ul className="space-y-4">
                     {[
                       { title: 'Semantic Analysis', desc: 'Understands the "why" behind your keywords.' },
                       { title: 'Brand Synergy', desc: 'Matches name rhythm to the chosen style.' },
                       { title: 'Global Context', desc: 'Checks for cultural relevance and meaning.' }
                     ].map(item => (
                       <li key={item.title} className="space-y-1">
                          <p className="text-xs font-black text-slate-900 uppercase">{item.title}</p>
                          <p className="text-xs text-slate-500">{item.desc}</p>
                       </li>
                     ))}
                  </ul>
               </div>

               <div className="bg-slate-900 rounded-3xl p-10 text-white space-y-8 flex flex-col justify-center">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold italic">Brand Wisdom</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">"A business name is the first chapter of your brand story. Make it memorable, short, and evocative of the problem you solve."</p>
                  </div>
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                     <p className="text-[10px] font-black text-accent uppercase tracking-widest mb-2">Try These Styles</p>
                     <div className="flex flex-wrap gap-2">
                        {['Minimalist', 'Vibrant', 'Technical', 'Classic'].map(s => (
                          <span key={s} className="px-3 py-1 bg-white/10 rounded-lg text-[9px] font-bold text-white/60">{s}</span>
                        ))}
                     </div>
                  </div>
               </div>
            </div>

            {/* SEO Content */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8 prose prose-slate max-w-none">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 font-primary">The Art of Naming Your Business</h2>
              <div className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                {tool.description}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
