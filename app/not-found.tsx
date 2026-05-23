import Link from 'next/link';
import { ArrowLeft, Search, Zap, Calculator, Code } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center px-4 py-20 text-center">
      <div className="space-y-8 max-w-2xl">
        <div className="relative">
          <h1 className="text-[10rem] md:text-[15rem] font-black text-slate-100 leading-none">404</h1>
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
             <h2 className="text-4xl md:text-5xl font-black text-slate-900 italic tracking-tight">
               Page Not <span className="text-primary underline decoration-8 underline-offset-4">Found.</span>
             </h2>
             <p className="text-slate-500 font-medium">The tool or page you&apos;re looking for has moved or doesn&apos;t exist.</p>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[3.5rem] border border-slate-200 shadow-2xl space-y-8">
           <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.3em]">Try these popular tools</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                 {[
                   { name: 'GST Calculator', icon: Calculator, href: '/tools/gst-calculator' },
                   { name: 'Word Counter', icon: Code, href: '/tools/word-counter' },
                   { name: 'AI Email Subject', icon: Zap, href: '/tools/ai-email-subject' },
                 ].map(item => (
                   <Link 
                     key={item.href} 
                     href={item.href}
                     className="flex flex-col items-center gap-3 p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-primary/30 hover:bg-white transition-all group"
                   >
                     <item.icon className="w-6 h-6 text-slate-400 group-hover:text-primary transition-colors" />
                     <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{item.name}</span>
                   </Link>
                 ))}
              </div>
           </div>

           <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-4">
              <Link 
                href="/" 
                className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-full text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20"
              >
                <ArrowLeft className="w-4 h-4" /> Return Home
              </Link>
              <Link 
                href="/tools" 
                className="px-8 py-4 bg-white border border-slate-200 text-slate-600 rounded-full text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all"
              >
                Browse All Tools
              </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
