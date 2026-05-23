'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Type, 
  ChevronRight, 
  Copy, 
  Trash2, 
  Check,
  Zap,
  Twitter,
  MessageSquare,
  Instagram,
  Settings,
  Search,
  ArrowRight,
  Info
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';

const PLATFORM_LIMITS = [
  { id: 'twitter', name: 'Twitter/X Post', limit: 280, icon: Twitter, color: 'text-sky-500' },
  { id: 'whatsapp', name: 'WhatsApp Content', limit: 1024, icon: MessageSquare, color: 'text-emerald-500' },
  { id: 'instagram', name: 'Insta Caption', limit: 2200, icon: Instagram, color: 'text-pink-500' },
  { id: 'meta-desc', name: 'Meta Description', limit: 160, icon: Search, color: 'text-indigo-500', min: 140 },
  { id: 'title-tag', name: 'SEO Title Tag', limit: 60, icon: Settings, color: 'text-orange-500', min: 50 }
];

const SMS_LIMITS = {
  single: 160,
  double: 306,
  triple: 459
};

export default function CharacterCounterPage() {
  const tool = toolsData.find(t => t.slug === 'character-counter')!;
  
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const chars = text.length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const lines = text ? text.split('\n').length : 0;
    return { chars, words, lines };
  }, [text]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const trimWhitespace = () => {
    setText(text.trim().replace(/\s+/g, ' '));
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
          <span className="text-slate-600 uppercase">Character Counter</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta">
                Live Character Counter
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
                Real-time tracking for social media, SEO, and SMS limits. Ensure your content fits everywhere perfectly.
              </p>
            </div>

            <AdUnit variant="banner" slot="tool-top-banner" />

            {/* Input Workspace */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
               <div className="p-8 md:p-10 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                     <div className="flex items-center gap-2">
                        <button 
                          onClick={trimWhitespace}
                          className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-bold rounded-xl border border-slate-200 transition-colors uppercase tracking-widest flex items-center gap-2"
                        >
                          <Zap className="w-4 h-4 text-orange-500" /> TRIM SPACES
                        </button>
                     </div>
                     <div className="flex items-center gap-2">
                        <button 
                          onClick={copyToClipboard}
                          className="p-2 text-slate-400 hover:text-primary transition-colors flex items-center gap-2 text-xs font-bold"
                        >
                          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                          {copied ? 'COPIED' : 'COPY'}
                        </button>
                        <button 
                          onClick={() => setText('')}
                          className="p-2 text-slate-400 hover:text-red-500 transition-colors flex items-center gap-2 text-xs font-bold"
                        >
                          <Trash2 className="w-4 h-4" />
                          CLEAR
                        </button>
                     </div>
                  </div>

                  <textarea 
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type or paste your content here..."
                    className="w-full h-[300px] bg-slate-50/50 border-2 border-slate-100 rounded-[2rem] p-8 text-xl text-slate-700 placeholder:text-slate-200 focus:border-primary focus:bg-white outline-none transition-all resize-none shadow-inner"
                  />
               </div>

               <div className="bg-slate-900 p-8 grid grid-cols-3 gap-6 text-white border-t border-white/5">
                  <div className="space-y-1 text-center">
                     <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em]">CHARACTERS</p>
                     <p className="text-4xl font-black text-accent font-plus-jakarta">{stats.chars}</p>
                  </div>
                  <div className="space-y-1 text-center border-x border-white/10">
                     <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em]">WORDS</p>
                     <p className="text-4xl font-black text-white font-plus-jakarta">{stats.words}</p>
                  </div>
                  <div className="space-y-1 text-center">
                     <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em]">LINES</p>
                     <p className="text-4xl font-black text-white font-plus-jakarta">{stats.lines}</p>
                  </div>
               </div>
            </div>

            {/* Platform Constraints Grid */}
            <div className="space-y-6">
               <h3 className="text-xl font-bold text-slate-900 border-l-4 border-primary pl-4">Platform Limit Analysis</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {PLATFORM_LIMITS.map((p) => {
                    const percentage = (stats.chars / p.limit) * 100;
                    const isOver = stats.chars > p.limit;
                    const isOptimal = p.min && stats.chars >= p.min && stats.chars <= p.limit;
                    
                    return (
                      <div key={p.id} className="bg-white p-6 rounded-3xl border border-slate-200 hover:shadow-lg transition-all space-y-4">
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                               <div className={cn("p-2 rounded-xl bg-slate-50", p.color)}>
                                  <p.icon className="w-5 h-5" />
                               </div>
                               <p className="text-sm font-bold text-slate-900">{p.name}</p>
                            </div>
                            <span className={cn("text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-widest", 
                              isOver ? "bg-red-100 text-red-600" : isOptimal ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-500"
                            )}>
                               {isOver ? "Limit Exceeded" : isOptimal ? "Optimal Length" : `${p.limit - stats.chars} Left`}
                            </span>
                         </div>
                         <div className="space-y-2">
                            <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                               <span>{stats.chars} / {p.limit}</span>
                               <span>{Math.round(Math.min(percentage, 100))}%</span>
                            </div>
                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                               <div 
                                 className={cn("h-full transition-all duration-500", 
                                   percentage > 90 ? "bg-red-500" : percentage > 70 ? "bg-orange-500" : "bg-primary"
                                 )}
                                 style={{ width: `${Math.min(percentage, 100)}%` }}
                               />
                            </div>
                         </div>
                      </div>
                    );
                  })}

                  {/* SMS Special Card */}
                  <div className="bg-slate-900 p-6 rounded-3xl space-y-4 col-span-1 md:col-span-2">
                     <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-white uppercase tracking-widest">SMS Segmentation</h4>
                        <div className="flex gap-2">
                           <span className={cn("text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-widest", stats.chars <= SMS_LIMITS.single ? "bg-emerald-500/20 text-emerald-400" : "bg-white/10 text-white/40")}>Part 1</span>
                           <span className={cn("text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-widest", stats.chars > SMS_LIMITS.single && stats.chars <= SMS_LIMITS.double ? "bg-orange-500/20 text-orange-400" : "bg-white/10 text-white/40")}>Part 2</span>
                           <span className={cn("text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-widest", stats.chars > SMS_LIMITS.double ? "bg-red-500/20 text-red-400" : "bg-white/10 text-white/40")}>MMS / Multi</span>
                        </div>
                     </div>
                     <p className="text-xs text-white/50 leading-relaxed">
                        Standard SMS is limited to 160 characters. Text beyond this is sent as multiple segments or MMS, which may incur additional carrier costs.
                     </p>
                  </div>
               </div>
            </div>

            <AdUnit variant="banner" slot="tool-bottom-banner" />

            {/* Content Section */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8 prose prose-slate max-w-none">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 font-primary">Why Character Counting Matters</h2>
              <div className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                {tool.description}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
             <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-8">
                <h3 className="text-xl font-bold">SEO Best Practices</h3>
                <div className="space-y-6">
                   <div className="space-y-2">
                      <p className="text-xs font-bold text-white/50 uppercase tracking-widest">Title Tags</p>
                      <p className="text-sm leading-relaxed text-slate-300 italic">"Keep titles between 50-60 characters to ensure they don't get truncated in Google search results."</p>
                   </div>
                   <div className="space-y-2">
                      <p className="text-xs font-bold text-white/50 uppercase tracking-widest">Meta Descriptions</p>
                      <p className="text-sm leading-relaxed text-slate-300 italic">"155-160 characters is the 'sweet spot' for driving higher click-through rates from the SERP."</p>
                   </div>
                </div>
             </div>

             <AdUnit variant="sidebar" slot="tool-sidebar-ad" />

             <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
                <h3 className="text-lg font-bold text-slate-900">Related Tools</h3>
                <div className="space-y-3">
                   {toolsData.filter(t => t.category === 'writing' && t.slug !== 'character-counter').slice(0, 5).map(t => (
                     <Link 
                       key={t.slug} 
                       href={`/tools/${t.slug}`}
                       className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-all group"
                     >
                        <span className="text-sm font-medium text-slate-400 group-hover:text-primary transition-colors">{t.name}</span>
                        <ArrowRight className="w-4 h-4 text-slate-200 group-hover:text-primary transition-all group-hover:translate-x-1" />
                     </Link>
                   ))}
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
