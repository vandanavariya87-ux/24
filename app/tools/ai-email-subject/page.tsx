'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Mail, 
  ChevronRight, 
  Copy, 
  Check,
  Send,
  Sparkles,
  BarChart3,
  MessageSquareText,
  Briefcase,
  Zap,
  ArrowRight,
  Loader2,
  AlertTriangle
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';
import { generateEmailSubjects } from '@/lib/gemini';

export default function AiEmailSubjectPage() {
  const tool = toolsData.find(t => t.slug === 'ai-email-subject')!;
  
  const [content, setContent] = useState('');
  const [tone, setTone] = useState('Professional');
  const [industry, setIndustry] = useState('');
  const [results, setResults] = useState<{ subject: string; openRate: 'High' | 'Medium' | 'Low' }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copyIndex, setCopyIndex] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!content) {
      setError("Please describe your email content.");
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      const subjects = await generateEmailSubjects(content, tone, industry);
      setResults(subjects);
    } catch (err: any) {
      setError(err.message || "Failed to generate subject lines.");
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
          <span className="text-slate-600 uppercase">AI Email Subject Generator</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-[10px] font-black uppercase tracking-widest">
                <Sparkles className="w-3 h-3" /> Marketing AI
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta">
                Boost Your Open Rates
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
                Tired of ignored emails? Use AI to craft high-conversion subject lines tailored to your audience and industry.
              </p>
            </div>

            <AdUnit variant="banner" slot="tool-top-banner" />

            {/* Input Workspace */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden">
               <div className="p-8 md:p-12 space-y-10">
                  <div className="space-y-4">
                     <div className="flex items-center justify-between">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                           <MessageSquareText className="w-4 h-4" /> Email Purpose / Content
                        </label>
                        <span className={cn("text-[10px] font-bold", content.length > 500 ? "text-red-500" : "text-slate-300")}>{content.length}/500</span>
                     </div>
                     <textarea 
                       placeholder="What is this email about? Describe your offer, announcement, or request briefly..."
                       value={content}
                       onChange={(e) => setContent(e.target.value.slice(0, 500))}
                       className="w-full h-32 bg-slate-50 border-2 border-slate-100 rounded-2xl p-6 text-sm italic focus:border-primary focus:bg-white outline-none transition-all resize-none shadow-inner"
                     />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-4">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                           <Zap className="w-4 h-4" /> Tone of Voice
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                           {['Professional', 'Friendly', 'Urgent', 'Formal', 'Playful', 'FOMO'].map(t => (
                             <button 
                               key={t}
                               onClick={() => setTone(t)}
                               className={cn("px-4 py-3 rounded-xl text-xs font-bold border transition-all", 
                                 tone === t ? "bg-primary border-primary text-white shadow-lg" : "bg-white border-slate-100 text-slate-500 hover:border-slate-200"
                               )}
                             >
                               {t}
                             </button>
                           ))}
                        </div>
                     </div>
                     <div className="space-y-4">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                           <Briefcase className="w-4 h-4" /> Industry / Context
                        </label>
                        <input 
                          type="text" 
                          placeholder="e.g. E-commerce, SaaS, HR"
                          value={industry}
                          onChange={(e) => setIndustry(e.target.value)}
                          className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:border-primary focus:bg-white outline-none transition-all shadow-inner"
                        />
                        <div className="p-4 bg-slate-900 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-slate-800 transition-colors" onClick={handleGenerate}>
                           <div className="flex items-center gap-3">
                              {isLoading ? <Loader2 className="w-5 h-5 text-accent animate-spin" /> : <Send className="w-5 h-5 text-accent group-hover:translate-x-1 transition-transform" />}
                              <p className="text-xs font-black text-white uppercase tracking-widest">{isLoading ? 'Generating Suggestions...' : 'Generate Subjects'}</p>
                           </div>
                           <Sparkles className="w-4 h-4 text-white/20 group-hover:text-accent transition-colors" />
                        </div>
                     </div>
                  </div>

                  {error && (
                    <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-xs font-bold">
                       <AlertTriangle className="w-4 h-4" /> {error}
                    </div>
                  )}
               </div>
            </div>

            {/* Results Grid */}
            {results.length > 0 && (
              <div className="space-y-6 animate-in slide-in-from-bottom-5 duration-700">
                 <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-900 border-l-4 border-accent pl-4">Optimization Suggestions</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Top {results.length} Variants</p>
                 </div>
                 <div className="grid grid-cols-1 gap-4">
                    {results.map((item, idx) => (
                      <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-6 flex items-center justify-between group hover:shadow-xl hover:border-primary/20 transition-all">
                         <div className="flex-1 space-y-2">
                            <h4 className="text-lg font-bold text-slate-900">{item.subject}</h4>
                            <div className="flex items-center gap-4">
                               <div className="flex items-center gap-1.5">
                                  <div className={cn("w-2 h-2 rounded-full", 
                                    item.openRate === 'High' ? "bg-emerald-500" : item.openRate === 'Medium' ? "bg-orange-500" : "bg-red-500"
                                  )} />
                                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.openRate} Potential Open Rate</span>
                               </div>
                               <span className="text-[10px] font-bold text-slate-300">|</span>
                               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Optimized for Spam Filters</span>
                            </div>
                         </div>
                         <button 
                           onClick={() => copyToClipboard(item.subject, idx)}
                           className={cn("p-4 rounded-2xl transition-all ml-6", 
                             copyIndex === idx ? "bg-emerald-500 text-white" : "bg-slate-50 text-slate-400 hover:bg-primary hover:text-white"
                           )}
                         >
                            {copyIndex === idx ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                         </button>
                      </div>
                    ))}
                 </div>
              </div>
            )}

            <AdUnit variant="banner" slot="tool-bottom-banner" />

            {/* Content Section */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8 prose prose-slate max-w-none">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 font-primary">Mastering the Inbox</h2>
              <div className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                {tool.description}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
             <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-8 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                   <Mail className="w-32 h-32 text-accent" />
                </div>
                <div className="space-y-6 relative">
                   <div className="flex items-center gap-3">
                      <div className="p-3 bg-white/10 rounded-2xl">
                         <BarChart3 className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="text-xl font-bold">Email Stats</h3>
                   </div>
                   <div className="space-y-6 mt-8">
                      <div className="space-y-1">
                         <p className="text-accent text-3xl font-black">47%</p>
                         <p className="text-xs text-slate-400 leading-relaxed uppercase tracking-widest font-bold">of recipients open email based on the subject line alone.</p>
                      </div>
                      <div className="space-y-1">
                         <p className="text-accent text-3xl font-black">69%</p>
                         <p className="text-xs text-slate-400 leading-relaxed uppercase tracking-widest font-bold">report email as spam based solely on the subject line.</p>
                      </div>
                   </div>
                   <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                      <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-2">Subject Tip</p>
                      <p className="text-xs text-white/50 italic leading-relaxed">&quot;Short subject lines (around 41 characters) outperform longer ones.&quot;</p>
                   </div>
                </div>
             </div>

             <AdUnit variant="sidebar" slot="tool-sidebar-ad" />

             <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
                <h3 className="text-lg font-bold text-slate-900">Digital Marketing Tools</h3>
                <div className="space-y-3">
                   {toolsData.filter(t => t.category === 'ai' && t.slug !== 'ai-email-subject').slice(0, 5).map(t => (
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
