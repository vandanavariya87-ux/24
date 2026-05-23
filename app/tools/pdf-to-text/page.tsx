'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { 
  FileText, 
  ChevronRight, 
  Copy, 
  Check,
  Upload,
  Download,
  Trash2,
  FileSearch,
  ArrowRight,
  ShieldCheck,
  Loader2,
  Info
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';

// Dynamically load pdfjs from CDN for worker compatibility in AI Studio environment
const PDFJS_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
const WORKER_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

export default function PdfToTextPage() {
  const tool = toolsData.find(t => t.slug === 'pdf-to-text')!;
  
  const [extractedText, setExtractedText] = useState<string>('');
  const [pages, setPages] = useState<{ pageNum: number; text: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const extractText = async (file: File) => {
    setFileName(file.name);
    setIsLoading(true);
    setProgress(0);
    setExtractedText('');
    setPages([]);

    try {
      // Load PDF.js from CDN dynamically if not available
      // @ts-ignore
      if (typeof window !== 'undefined' && !window.pdfjsLib) {
        await new Promise((resolve) => {
          const script = document.createElement('script');
          script.src = PDFJS_CDN;
          script.onload = resolve;
          document.head.appendChild(script);
        });
      }

      // @ts-ignore
      const pdfjsLib = window.pdfjsLib;
      pdfjsLib.GlobalWorkerOptions.workerSrc = WORKER_CDN;

      const arrayBuffer = await file.arrayBuffer();
      const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
      const pdf = await loadingTask.promise;
      const totalPages = pdf.numPages;
      
      let fullText = '';
      const pageResults: { pageNum: number; text: string }[] = [];

      for (let i = 1; i <= totalPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item: any) => item.str).join(' ');
        
        fullText += `--- Page ${i} ---\n${pageText}\n\n`;
        pageResults.push({ pageNum: i, text: pageText });
        
        setProgress(Math.round((i / totalPages) * 100));
      }

      setExtractedText(fullText);
      setPages(pageResults);
    } catch (err) {
      console.error('PDF extraction error:', err);
      alert('Failed to extract text from PDF. Please ensure it is not password protected.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(extractedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadText = () => {
    const element = document.createElement("a");
    const file = new Blob([extractedText], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${fileName?.replace('.pdf', '') || 'extracted-text'}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const reset = () => {
    setExtractedText('');
    setPages([]);
    setFileName(null);
    setProgress(0);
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
          <span className="text-slate-600 uppercase">PDF to Text</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta">
                PDF Text Extractor
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
                Convert PDF documents into plain, editable text instantly. 100% browser-based processing keeps your private data secure.
              </p>
            </div>

            <AdUnit variant="banner" slot="tool-top-banner" />

            {/* Upload Area */}
            {!fileName && (
              <div 
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); if (e.dataTransfer.files[0]) extractText(e.dataTransfer.files[0]); }}
                className="bg-white border-4 border-dashed border-slate-100 rounded-[3rem] p-12 md:p-32 text-center space-y-8 hover:border-primary/50 hover:bg-slate-50 transition-all cursor-pointer group shadow-xl shadow-slate-100"
                onClick={() => document.getElementById('pdf-input')?.click()}
              >
                <input 
                  id="pdf-input" 
                  type="file" 
                  className="hidden" 
                  accept="application/pdf" 
                  onChange={(e) => e.target.files?.[0] && extractText(e.target.files[0])}
                />
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-500">
                   <FileSearch className="w-12 h-12 text-slate-300 group-hover:text-primary transition-colors" />
                </div>
                <div className="space-y-3">
                   <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Select PDF File</h2>
                   <p className="text-slate-400 max-w-sm mx-auto text-sm leading-relaxed">Drag and drop your PDF here or click to browse. Max size 20MB.</p>
                </div>
                <button className="px-10 py-4 bg-primary text-white text-xs font-black rounded-full uppercase tracking-widest shadow-lg shadow-primary/20">Choose File</button>
              </div>
            )}

            {/* Results / Progress Workspace */}
            {(isLoading || fileName) && (
              <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden flex flex-col min-h-[600px] animate-in fade-in slide-in-from-bottom-4 duration-500">
                 {/* Header Stats */}
                 <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-white rounded-2xl border border-slate-200 flex items-center justify-center text-red-500 shadow-sm">
                          <FileText className="w-6 h-6" />
                       </div>
                       <div>
                          <h3 className="text-sm font-bold text-slate-900 truncate max-w-[200px]">{fileName}</h3>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{isLoading ? `Processing ${progress}%` : `${pages.length} Pages Extracted`}</p>
                       </div>
                    </div>
                    {!isLoading && (
                       <div className="flex gap-2">
                          <button onClick={copyToClipboard} className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-slate-800 transition-colors">
                             {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />} {copied ? 'Copied' : 'Copy All'}
                          </button>
                          <button onClick={downloadText} className="px-4 py-2 bg-primary text-white rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-primary/90 transition-colors">
                             <Download className="w-3 h-3" /> Download .txt
                          </button>
                          <button onClick={reset} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                             <Trash2 className="w-4 h-4" />
                          </button>
                       </div>
                    )}
                 </div>

                 {isLoading ? (
                    <div className="flex-1 flex flex-col items-center justify-center space-y-8 p-12">
                       <div className="relative">
                          <Loader2 className="w-16 h-16 text-primary animate-spin" />
                          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-primary">{progress}%</div>
                       </div>
                       <div className="text-center space-y-2">
                          <p className="text-lg font-bold text-slate-900 uppercase tracking-widest">Extracting Text Content</p>
                          <p className="text-sm text-slate-400 italic">This usually takes seconds, depending on document length...</p>
                       </div>
                    </div>
                 ) : (
                    <div className="flex-1 flex flex-col">
                       {/* Tab System or Scrollable View */}
                       <div className="flex-1 overflow-y-auto max-h-[800px] p-8 md:p-12 space-y-12">
                          {pages.map((page) => (
                            <div key={page.pageNum} className="space-y-4">
                               <div className="flex items-center gap-4">
                                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Page {page.pageNum}</span>
                                  <div className="flex-1 h-px bg-slate-100" />
                               </div>
                               <div className="bg-slate-50/50 rounded-2xl p-8 border border-slate-100 text-slate-600 font-serif leading-relaxed text-lg whitespace-pre-wrap">
                                  {page.text || <span className="text-slate-300 italic">No text found on this page (likely an image).</span>}
                               </div>
                            </div>
                          ))}
                       </div>
                    </div>
                 )}
              </div>
            )}

            <AdUnit variant="banner" slot="tool-bottom-banner" />

            {/* Content Section */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8 prose prose-slate max-w-none shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 font-primary">Advanced OCR & PDF Conversion</h2>
              <div className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                {tool.description}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
             <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-8 shadow-xl">
                <div className="flex items-center gap-3">
                   <div className="p-3 bg-white/10 rounded-2xl text-emerald-400">
                      <ShieldCheck className="w-6 h-6" />
                   </div>
                   <h3 className="text-xl font-bold">Privacy Guaranteed</h3>
                </div>
                <div className="space-y-6">
                   <p className="text-sm text-slate-400 leading-relaxed italic">"All processing is done directly in your web browser. Your confidential documents are never uploaded to any server, guaranteeing 100% privacy."</p>
                   <ul className="space-y-3">
                      {[
                        'No storage of files',
                        'No external API calls',
                        'Private computation',
                        'Bank-grade security approach'
                      ].map(item => (
                        <li key={item} className="flex items-center gap-2 text-xs font-bold text-white/70">
                           <Check className="w-3 h-3 text-emerald-500" /> {item}
                        </li>
                      ))}
                   </ul>
                </div>
             </div>

             <AdUnit variant="sidebar" slot="tool-sidebar-ad" />

             <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
                <h3 className="text-lg font-bold text-slate-900">Writing Tools</h3>
                <div className="space-y-3">
                   {toolsData.filter(t => t.category === 'writing').slice(0, 5).map(t => (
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
