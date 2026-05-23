'use client';

import { Share2, Link as LinkIcon, Twitter, Linkedin, MessageCircle } from 'lucide-react';
import { useState } from 'react';

interface ShareButtonsProps {
  url: string;
  title: string;
}

export default function ShareButtons({ url, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const fullUrl = typeof window !== 'undefined' ? `${window.location.origin}${url}` : url;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareData = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(fullUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(fullUrl)}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(`${title} ${fullUrl}`)}`,
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2 mr-2">
        <Share2 className="w-3 h-3" /> Share This Tool
      </span>
      
      <button 
        onClick={copyToClipboard}
        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${copied ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
        title="Copy Link"
      >
        <LinkIcon className="w-4 h-4" />
      </button>

      <a 
        href={shareData.whatsapp} 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-10 h-10 bg-[#25D366]/10 text-[#25D366] rounded-xl flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all shadow-sm"
        title="Share on WhatsApp"
      >
        <MessageCircle className="w-4 h-4" />
      </a>

      <a 
        href={shareData.twitter} 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center hover:bg-black transition-all shadow-sm"
        title="Share on X"
      >
        <Twitter className="w-4 h-4 fill-current" />
      </a>

      <a 
        href={shareData.linkedin} 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-10 h-10 bg-[#0077b5]/10 text-[#0077b5] rounded-xl flex items-center justify-center hover:bg-[#0077b5] hover:text-white transition-all shadow-sm"
        title="Share on LinkedIn"
      >
        <Linkedin className="w-4 h-4" />
      </a>
    </div>
  );
}
