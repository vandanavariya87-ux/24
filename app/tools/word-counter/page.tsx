'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Type, 
  ChevronRight, 
  Copy, 
  Trash2, 
  Clock, 
  Mic, 
  Hash, 
  AlignLeft, 
  Layers, 
  Check,
  Info,
  ArrowRight
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';

export default function WordCounterPage() {
  const tool = toolsData.find(t => t.slug === 'word-counter')!;
  
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const charsWithSpaces = text.length;
    const charsWithoutSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter(Boolean).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n+/).filter(Boolean).length : 0;
    const lines = text ? text.split('\n').length : 0;
    
    // Reading time: ~200 wpm
    const readingTime = Math.ceil(words / 200);
    // Speaking time: ~130 wpm
    const speakingTime = Math.ceil(words / 130);

    // Unique words
    const wordList = trimmed.toLowerCase().match(/\b(\w+)\b/g) || [];
    const uniqueWords = new Set(wordList).size;
    
    // Avg word length
    const avgWordLength = words > 0 ? (wordList.join('').length / words).toFixed(1) : '0';

    // Keyword density
    const wordFreq: Record<string, number> = {};
    wordList.forEach(w => {
      if (w.length > 2) { // Filter short words
        wordFreq[w] = (wordFreq[w] || 0) + 1;
      }
    });
    const keywords = Object.entries(wordFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);

    return {
      words,
      charsWithSpaces,
      charsWithoutSpaces,
      sentences,
      paragraphs,
      lines,
      readingTime,
      speakingTime,
      uniqueWords,
      avgWordLength,
      keywords
    };
  }, [text]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const transformText = (type: 'upper' | 'lower' | 'title' | 'sentence') => {
    if (!text) return;
    let newText = '';
    switch(type) {
      case 'upper': newText = text.toUpperCase(); break;
      case 'lower': newText = text.toLowerCase(); break;
      case 'title': 
        newText = text.toLowerCase().split(' ').map(w => w.charAt(0).toUpperCase() + w.substring(1)).join(' '); 
        break;
      case 'sentence':
        newText = text.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, c => c.toUpperCase());
        break;
    }
    setText(newText);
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
          <span className="text-slate-600 uppercase">Word Counter</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta">
                Professional Word Counter
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
                Analyze your text in real-time. Get detailed statistics, keyword density, and time estimates for reading or speaking.
              </p>
            </div>

            <AdUnit variant="banner" slot="tool-top-banner" />

            {/* Main Workspace */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col">
               <div className="p-8 md:p-10 space-y-6">
                  {/* Toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                     <div className="flex items-center gap-2">
                        <button 
                          onClick={() => transformText('upper')}
                          className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg border border-slate-200 transition-colors uppercase tracking-widest"
                        >
                          UPPERCASE
                        </button>
                        <button 
                          onClick={() => transformText('lower')}
                          className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg border border-slate-200 transition-colors uppercase tracking-widest"
                        >
                          lowercase
                        </button>
                        <button 
                          onClick={() => transformText('title')}
                          className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg border border-slate-200 transition-colors uppercase tracking-widest"
                        >
                          Title Case
                        </button>
                        <button 
                          onClick={() => transformText('sentence')}
                          className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg border border-slate-200 transition-colors uppercase tracking-widest"
                        >
                          Sentence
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
                    placeholder="Type or paste your text here..."
                    className="w-full h-[400px] bg-slate-50/50 border-2 border-slate-100 rounded-[2rem] p-8 text-lg text-slate-700 placeholder:text-slate-300 focus:border-primary focus:bg-white outline-none transition-all resize-none shadow-inner"
                  />
               </div>

               {/* Quick Stats Footer */}
               <div className="bg-slate-900 px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-white border-t border-white/5">
                  <div className="space-y-1">
                     <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Words</p>
                     <p className="text-2xl font-black text-accent">{stats.words}</p>
                  </div>
                  <div className="space-y-1">
                     <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Characters</p>
                     <p className="text-2xl font-black text-white">{stats.charsWithSpaces}</p>
                  </div>
                  <div className="space-y-1">
                     <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Sentences</p>
                     <p className="text-2xl font-black text-white">{stats.sentences}</p>
                  </div>
                  <div className="space-y-1">
                     <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Reading Time</p>
                     <p className="text-2xl font-black text-emerald-400">{stats.readingTime}m</p>
                  </div>
               </div>
            </div>

            <AdUnit variant="banner" slot="tool-bottom-banner" />

            {/* Keyword Density */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8">
               <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                    <Hash className="w-6 h-6 text-primary" /> Keyword Density
                  </h3>
                  <span className="text-xs text-slate-400 font-medium">Top 10 most used words (3+ chars)</span>
               </div>
               <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  {stats.keywords.length > 0 ? stats.keywords.map(([word, freq]) => (
                    <div key={word} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1 group hover:border-primary/30 transition-all">
                       <p className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">{word}</p>
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{freq} times</p>
                    </div>
                  )) : (
                    <div className="col-span-full py-12 text-center text-slate-400 text-sm">
                       No keyword data available. Start typing...
                    </div>
                  )}
               </div>
            </div>

            {/* Content Section */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8 prose prose-slate max-w-none">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 font-primary">Mastering Content with Precision</h2>
              <div className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                {tool.description}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
             <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-8">
                <h3 className="text-lg font-bold text-slate-900 font-plus-jakarta">Advanced Stats</h3>
                <div className="space-y-6">
                   <div className="flex gap-4">
                      <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                         <AlignLeft className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="space-y-1">
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-[10px]">Average Word Length</p>
                         <p className="text-lg font-bold text-slate-900">{stats.avgWordLength} chars</p>
                      </div>
                   </div>
                   <div className="flex gap-4">
                      <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0">
                         <Type className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div className="space-y-1">
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-[10px]">Unique Words</p>
                         <p className="text-lg font-bold text-slate-900">{stats.uniqueWords}</p>
                      </div>
                   </div>
                   <div className="flex gap-4">
                      <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center shrink-0">
                         <Layers className="w-5 h-5 text-orange-600" />
                      </div>
                      <div className="space-y-1">
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-[10px]">Paragraphs / Lines</p>
                         <p className="text-lg font-bold text-slate-900">{stats.paragraphs} / {stats.lines}</p>
                      </div>
                   </div>
                   <div className="flex gap-4">
                      <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center shrink-0">
                         <Mic className="w-5 h-5 text-purple-600" />
                      </div>
                      <div className="space-y-1">
                         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-[10px]">Speaking Time</p>
                         <p className="text-lg font-bold text-slate-900">{stats.speakingTime} min</p>
                      </div>
                   </div>
                </div>
             </div>

             <AdUnit variant="sidebar" slot="tool-sidebar-ad" />

             <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-6">
                <h3 className="text-lg font-bold">Related Tools</h3>
                <div className="space-y-3">
                   {toolsData.filter(t => t.category === 'writing' && t.slug !== 'word-counter').slice(0, 5).map(t => (
                     <Link 
                       key={t.slug} 
                       href={`/tools/${t.slug}`}
                       className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 transition-all group"
                     >
                        <span className="text-sm font-medium text-slate-400 group-hover:text-white transition-colors">{t.name}</span>
                        <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-accent transition-all group-hover:translate-x-1" />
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
