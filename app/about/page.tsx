import { Metadata } from 'next';
import Link from 'next/link';
import { 
  History, 
  Target, 
  Lightbulb, 
  Users, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  ChevronRight,
  TrendingUp,
  Globe,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'About Om Shree Sales Corporation | India&apos;s Premier Business Tools Platform',
  description: 'Learn about Om Shree Sales Corporation&apos;s mission to empower Indian MSMEs and startups with high-quality, free digital tools and calculators.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 uppercase">About Us</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 divide-y divide-slate-100">
        
        {/* Hero Section */}
        <section className="pb-20 space-y-12">
           <div className="max-w-3xl space-y-6">
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight font-plus-jakarta italic leading-[1.1]">
                Empowering the Bharat <span className="text-primary">Entrepreneur.</span>
              </h1>
              <p className="text-slate-500 text-xl leading-relaxed">
                Om Shree Sales Corporation is dedicated to simplifying business operations for millions of Indian small business owners, freelancers, and startups through precision-engineered digital tools.
              </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-100 space-y-4">
                 <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                    <History className="w-6 h-6" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900">Our Story</h3>
                 <p className="text-sm text-slate-500 leading-relaxed">
                    Founded in Surat, Gujarat, we noticed a significant gap between complex enterprise software and the daily needs of MSME owners. We began as a small consultancy and evolved into a digital infrastructure provider.
                 </p>
              </div>
              <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white space-y-4 shadow-2xl">
                 <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center text-accent">
                    <Target className="w-6 h-6" />
                 </div>
                 <h3 className="text-xl font-bold">Our Mission</h3>
                 <p className="text-sm text-slate-400 leading-relaxed">
                    To democratize premium business intelligence. We believe that lack of capital shouldn&apos;t mean a lack of accuracy. Our tools are, and always will be, 100% free for everyone.
                 </p>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-100 space-y-4">
                 <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                    <Lightbulb className="w-6 h-6" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
                 <p className="text-sm text-slate-500 leading-relaxed">
                    To be the primary digital companion for every business transaction in India—from the local grocery store to the high-growth tech startup.
                 </p>
              </div>
           </div>
        </section>

        {/* Value Propositions */}
        <section className="py-24">
           <div className="text-center space-y-4 mb-20">
              <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Why Choose Om Shree?</h2>
              <p className="text-slate-500 max-w-2xl mx-auto">We don't just build calculators; we build trust through mathematical precision and user-centric design.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { icon: ShieldCheck, title: '100% Privacy', desc: 'Most calculations happen in your browser. We don&apos;t peek at your data.' },
                { icon: CheckCircle2, title: 'GST Compliant', desc: 'Updated regularly to match the latest Indian tax laws and slabs.' },
                { icon: TrendingUp, title: 'High Performance', desc: 'Lightweight code ensures our tools load instantly even on 3G networks.' },
                { icon: Globe, title: 'Bharat First', desc: 'Designed with the specific nuances of the Indian market in mind.' },
              ].map((val, idx) => (
                <div key={idx} className="space-y-4 group">
                   <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 border border-slate-100">
                      <val.icon className="w-8 h-8" />
                   </div>
                   <h4 className="text-lg font-bold text-slate-900 uppercase tracking-tight">{val.title}</h4>
                   <p className="text-sm text-slate-500 leading-relaxed">{val.desc}</p>
                </div>
              ))}
           </div>
        </section>

        {/* Team Section */}
        <section className="py-24 space-y-16">
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-xl space-y-4">
                 <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Meet the Minds</h2>
                 <p className="text-slate-500">A small team with big dreams. We are engineers, tax consultants, and business enthusiasts working to simplify your workflow.</p>
              </div>
              <Link href="/contact" className="px-8 py-4 bg-slate-900 text-white text-xs font-black rounded-full uppercase tracking-widest hover:bg-slate-800 transition-colors">Join Our Community</Link>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'Amit Varma', role: 'Founder & CEO', desc: '15+ years experience in Indian retail and business consulting.' },
                { name: 'Priya Mehta', role: 'Lead Developer', desc: 'Architect of our high-speed tool engine and AI integration expert.' },
                { name: 'Rahul Joshi', role: 'Tax Strategist', desc: 'Ensures absolute compliance with GST and Indian corporate laws.' },
              ].map(member => (
                <div key={member.name} className="p-10 bg-white border border-slate-100 rounded-[3rem] space-y-6 hover:shadow-2xl transition-all group">
                   <div className="w-24 h-24 bg-slate-100 rounded-full mx-auto overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                      <div className="w-full h-full bg-slate-200" />
                   </div>
                   <div className="text-center space-y-2">
                      <h4 className="text-xl font-bold text-slate-900">{member.name}</h4>
                      <p className="text-[10px] font-black text-primary uppercase tracking-widest">{member.role}</p>
                      <p className="text-sm text-slate-400 leading-relaxed pt-2">{member.desc}</p>
                   </div>
                </div>
              ))}
           </div>
        </section>

        {/* Statistics CTA */}
        <section className="py-24">
           <div className="bg-slate-900 rounded-[4rem] p-12 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl">
              <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-30" />
              <div className="space-y-6 max-w-lg relative">
                 <h2 className="text-4xl md:text-5xl font-black text-white italic tracking-tight">Numbers that <span className="text-accent underline decoration-4">Speak.</span></h2>
                 <p className="text-slate-400">Since Jan 2025, we have helped thousands of business owners save millions of hours in manual calculations.</p>
                 <div className="flex gap-8 pt-4">
                    <div>
                       <p className="text-3xl font-black text-white">20+</p>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Free Tools</p>
                    </div>
                    <div>
                       <p className="text-3xl font-black text-white">10k+</p>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Monthly Users</p>
                    </div>
                    <div>
                       <p className="text-3xl font-black text-white">100%</p>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Free Forever</p>
                    </div>
                 </div>
              </div>
              <div className="relative group">
                 <Link href="/tools" className="w-24 h-24 md:w-32 md:h-32 bg-accent rounded-full flex items-center justify-center text-slate-900 font-black text-xs uppercase tracking-widest animate-pulse group-hover:scale-110 group-hover:animate-none transition-all">
                    Explore
                 </Link>
                 <div className="absolute -top-4 -right-4 bg-white text-slate-900 p-3 rounded-2xl shadow-xl">
                    <Zap className="w-6 h-6" />
                 </div>
              </div>
           </div>
        </section>

        {/* Schema.org Organization Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Om Shree Sales Corporation",
              "url": "https://om-shree.example.com",
              "logo": "https://om-shree.example.com/logo.png",
              "description": "Provider of free business tools and calculators for Indian entrepreneurs.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Surat",
                "addressRegion": "Gujarat",
                "addressCountry": "India"
              },
              "founders": [
                {
                  "@type": "Person",
                  "name": "Amit Varma"
                }
              ]
            })
          }}
        />
      </div>
    </div>
  );
}
