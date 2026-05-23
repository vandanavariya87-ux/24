'use client';

import { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { 
  FileImage, 
  ChevronRight, 
  Copy, 
  Check,
  Upload,
  Code,
  Box,
  Trash2,
  Download,
  AlertCircle,
  Undo2,
  ArrowRight,
  Info
} from 'lucide-react';
import { toolsData } from '@/lib/tools-data';
import { cn } from '@/lib/utils';
import AdUnit from '@/components/AdUnit';

export default function ImageToBase64Page() {
  const tool = toolsData.find(t => t.slug === 'image-to-base64')!;
  
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [base64, setBase64] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copyType, setCopyType] = useState<'raw' | 'html' | 'css' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [imageMeta, setImageMeta] = useState<{ width: number; height: number; size: number } | null>(null);

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file');
      return;
    }
    setError(null);
    setImageFile(file);
    setIsLoading(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setBase64(result);
      setPreviewUrl(result);
      
      const img = new Image();
      img.onload = () => {
        setImageMeta({
          width: img.width,
          height: img.height,
          size: file.size
        });
        setIsLoading(false);
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  const handleDecode = (val: string) => {
    setBase64(val);
    if (!val.startsWith('data:image/')) {
      if (val.length > 50) setPreviewUrl(`data:image/png;base64,${val}`);
      else setPreviewUrl(null);
    } else {
      setPreviewUrl(val);
    }
  };

  const copyToClipboard = (type: 'raw' | 'html' | 'css') => {
    if (!base64) return;
    let text = base64;
    if (type === 'html') text = `<img src="${base64}" alt="Base64 Image" />`;
    if (type === 'css') text = `background-image: url("${base64}");`;

    navigator.clipboard.writeText(text);
    setCopyType(type);
    setTimeout(() => setCopyType(null), 2000);
  };

  const reset = () => {
    setImageFile(null);
    setPreviewUrl(null);
    setBase64('');
    setImageMeta(null);
    setError(null);
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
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
          <span className="text-slate-600 uppercase">Image to Base64</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta">
                Base64 Converter
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
                Convert images to data strings for embedding in HTML/CSS, or decode Base64 strings back to images instantly.
              </p>
            </div>

            <AdUnit variant="banner" slot="tool-top-banner" />

            {/* Mode Switcher */}
            <div className="flex bg-slate-100 p-1 rounded-2xl w-fit">
               <button 
                 onClick={() => { setMode('encode'); reset(); }}
                 className={cn("px-6 py-2.5 rounded-xl text-xs font-bold transition-all uppercase tracking-widest", mode === 'encode' ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700")}
               >
                 Image to Base64
               </button>
               <button 
                 onClick={() => { setMode('decode'); reset(); }}
                 className={cn("px-6 py-2.5 rounded-xl text-xs font-bold transition-all uppercase tracking-widest", mode === 'decode' ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700")}
               >
                 Base64 to Image
               </button>
            </div>

            {/* Main Interface */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden min-h-[500px] flex flex-col">
               {mode === 'encode' ? (
                 <div className="flex-1 p-8 md:p-12 space-y-10">
                   {!previewUrl ? (
                     <div 
                       onDragOver={(e) => e.preventDefault()}
                       onDrop={(e) => { e.preventDefault(); if (e.dataTransfer.files[0]) handleFileUpload(e.dataTransfer.files[0]); }}
                       className="border-4 border-dashed border-slate-100 rounded-[3rem] p-12 md:p-24 flex flex-col items-center justify-center text-center space-y-6 hover:border-primary/50 hover:bg-slate-50/50 transition-all cursor-pointer group"
                       onClick={() => document.getElementById('file-input')?.click()}
                     >
                       <input 
                         id="file-input" 
                         type="file" 
                         className="hidden" 
                         accept="image/*" 
                         onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                       />
                       <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                          <Upload className="w-10 h-10 text-slate-300 group-hover:text-primary transition-colors" />
                       </div>
                       <div className="space-y-2">
                          <h3 className="text-xl font-bold text-slate-900 uppercase">Drop your image here</h3>
                          <p className="text-slate-400 text-sm max-w-xs mx-auto">Supports PNG, JPG, WEBP, and SVG. Max size 5MB recommended.</p>
                       </div>
                       <button className="px-8 py-3 bg-primary text-white text-xs font-black rounded-full uppercase tracking-widest">Browse Files</button>
                     </div>
                   ) : (
                     <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex flex-col md:flex-row gap-8">
                           <div className="w-full md:w-1/3 space-y-4">
                              <div className="aspect-square bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 flex items-center justify-center p-4">
                                 <img src={previewUrl} alt="Preview" className="max-w-full max-h-full object-contain rounded-xl shadow-lg" />
                              </div>
                              <div className="bg-slate-900 p-6 rounded-2xl text-white space-y-3">
                                 <div className="flex justify-between items-center text-[10px] uppercase font-bold text-white/40">
                                    <span>Dimensions</span>
                                    <span className="text-white">{imageMeta?.width}x{imageMeta?.height} px</span>
                                 </div>
                                 <div className="flex justify-between items-center text-[10px] uppercase font-bold text-white/40">
                                    <span>File Size</span>
                                    <span className="text-white">{imageMeta && formatSize(imageMeta.size)}</span>
                                 </div>
                              </div>
                              <button onClick={reset} className="w-full py-4 border-2 border-slate-100 text-slate-400 hover:text-red-500 hover:border-red-100 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold transition-all uppercase tracking-widest">
                                 <Trash2 className="w-4 h-4" /> Change Image
                              </button>
                           </div>

                           <div className="flex-1 space-y-6">
                              <div className="space-y-2">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Base64 Output</label>
                                <textarea 
                                  readOnly
                                  value={base64}
                                  className="w-full h-[180px] bg-slate-50 border border-slate-200 rounded-2xl p-6 font-mono text-[10px] text-slate-500 focus:outline-none transition-all resize-none overflow-y-auto break-all"
                                />
                                <div className="p-3 bg-orange-50 border border-orange-100 rounded-xl flex items-center gap-2 text-orange-600 text-[10px] font-bold">
                                   <AlertCircle className="w-3 h-3" />
                                   Note: Base64 strings are ~33% larger than the original binary file.
                                </div>
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                 <button onClick={() => copyToClipboard('raw')} className="py-4 bg-primary text-white rounded-2xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all">
                                    {copyType === 'raw' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                    Raw String
                                 </button>
                                 <button onClick={() => copyToClipboard('html')} className="py-4 bg-slate-900 text-white rounded-2xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all">
                                    {copyType === 'html' ? <Check className="w-4 h-4" /> : <Code className="w-4 h-4" />}
                                    HTML Tag
                                 </button>
                                 <button onClick={() => copyToClipboard('css')} className="py-4 bg-white border border-slate-200 text-slate-900 rounded-2xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all">
                                    {copyType === 'css' ? <Check className="w-4 h-4" /> : <Box className="w-4 h-4" />}
                                    CSS Tag
                                 </button>
                              </div>
                           </div>
                        </div>
                     </div>
                   )}
                 </div>
               ) : (
                 <div className="flex-1 p-8 md:p-12 space-y-8">
                    <div className="space-y-2">
                       <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Paste Base64 String Here</label>
                       <textarea 
                         value={base64}
                         onChange={(e) => handleDecode(e.target.value)}
                         placeholder="data:image/png;base64,..."
                         className="w-full h-[200px] bg-slate-50 border-2 border-slate-100 rounded-[2rem] p-8 font-mono text-[10px] text-slate-600 focus:border-primary focus:bg-white outline-none transition-all resize-none shadow-inner break-all"
                       />
                    </div>

                    <div className="bg-slate-50 rounded-[2.5rem] p-10 flex flex-col items-center justify-center min-h-[300px] border border-slate-100 space-y-6">
                       {previewUrl ? (
                         <div className="space-y-6 flex flex-col items-center animate-in zoom-in-95 duration-500">
                           <img src={previewUrl} alt="Decoded" className="max-w-full max-h-[400px] rounded-3xl shadow-2xl border-4 border-white" />
                           <a 
                             href={previewUrl} 
                             download="decoded-omshree.png"
                             className="px-10 py-4 bg-primary text-white text-xs font-black rounded-full uppercase tracking-widest flex items-center gap-2 shadow-lg hover:shadow-primary/20 transition-all"
                           >
                             <Download className="w-4 h-4" /> Download Image
                           </a>
                         </div>
                       ) : (
                         <div className="text-center space-y-4">
                            <Undo2 className="w-12 h-12 text-slate-200 mx-auto" />
                            <div className="space-y-1">
                               <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Decoder Waiting</p>
                               <p className="text-xs text-slate-300">Image preview will appear here</p>
                            </div>
                         </div>
                       )}
                    </div>
                 </div>
               )}
            </div>

            <AdUnit variant="banner" slot="tool-bottom-banner" />

            {/* Content Section */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 space-y-8 prose prose-slate max-w-none">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 font-primary">Understanding Base64 Encoding</h2>
              <div className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                {tool.description}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
             <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-8 shadow-xl">
                <div className="flex items-center gap-3">
                   <div className="p-3 bg-white/10 rounded-2xl text-accent">
                      <Code className="w-6 h-6" />
                   </div>
                   <h3 className="text-xl font-bold">Use Cases</h3>
                </div>
                <div className="space-y-6">
                   <div className="space-y-2">
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Performance</p>
                      <p className="text-sm text-slate-300 leading-relaxed">Embed small icons (under 2KB) directly in CSS to reduce the number of HTTP requests.</p>
                   </div>
                   <div className="space-y-2">
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Emails</p>
                      <p className="text-sm text-slate-300 leading-relaxed">Embed images in HTML emails to ensure logos appear without needing a remote server.</p>
                   </div>
                   <div className="space-y-2">
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Privacy</p>
                      <p className="text-sm text-slate-300 leading-relaxed">Share images encoded as text when standard file uploads are restricted.</p>
                   </div>
                </div>
             </div>

             <AdUnit variant="sidebar" slot="tool-sidebar-ad" />

             <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
                <h3 className="text-lg font-bold text-slate-900">Related Tools</h3>
                <div className="space-y-3">
                   {toolsData.filter(t => t.category === 'utility' && t.slug !== 'image-to-base64').slice(0, 5).map(t => (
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
