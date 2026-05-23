import { Metadata } from 'next';
import Link from 'next/link';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ChevronRight, 
  MessageSquare,
  ArrowRight,
  Send,
  Linkedin,
  Twitter,
  Facebook,
  HelpCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Contact Us | Om Shree Sales Corporation',
  description: 'Get in touch with Om Shree Sales Corporation. We are here to help with your tool feedback, business inquiries, and partnership requests.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 uppercase">Contact</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Contact Form Half */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight font-plus-jakarta italic underline decoration-primary decoration-8 underline-offset-8">
                Let&apos;s Talk.
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-xl">
                Have a feature request? Found a bug? Or just want to say hi? Fill out the form below and we&apos;ll get back to you within 24 business hours.
              </p>
            </div>

            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-slate-100 shadow-slate-200/50 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
               <form action="https://formspree.io/f/placeholder" method="POST" className="space-y-8 relative">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                       <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                       <input 
                         name="name" 
                         type="text" 
                         required
                         placeholder="Amit Patel"
                         className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm focus:border-primary focus:bg-white outline-none transition-all shadow-inner"
                       />
                    </div>
                    <div className="space-y-3">
                       <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                       <input 
                         name="email" 
                         type="email" 
                         required
                         placeholder="amit@company.com"
                         className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm focus:border-primary focus:bg-white outline-none transition-all shadow-inner"
                       />
                    </div>
                  </div>

                  <div className="space-y-3">
                     <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Inquiry Type</label>
                     <select 
                       name="subject"
                       className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:border-primary appearance-none outline-none shadow-inner"
                     >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Feature Request">Request a New Tool</option>
                        <option value="Bug Report">Found an Error</option>
                        <option value="Partnership">Partnership / Advertising</option>
                     </select>
                  </div>

                  <div className="space-y-3">
                     <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Your Message</label>
                     <textarea 
                       name="message" 
                       required
                       placeholder="How can we help you?"
                       className="w-full h-40 bg-slate-50 border-2 border-slate-100 rounded-3xl p-6 text-sm focus:border-primary focus:bg-white outline-none transition-all resize-none shadow-inner"
                     />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-primary text-white py-6 rounded-3xl text-xs font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all group"
                  >
                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    Transmit Message
                  </button>
               </form>
            </div>
          </div>

          {/* Contact Info Half */}
          <div className="lg:col-span-5 space-y-12">
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white space-y-10 shadow-2xl relative overflow-hidden">
               <div className="absolute bottom-0 right-0 p-8 opacity-10">
                  <MessageSquare className="w-48 h-48" />
               </div>
               
               <div className="space-y-2 relative">
                  <h3 className="text-2xl font-black italic tracking-tight">Business Info</h3>
                  <p className="text-slate-400 text-sm">Operating directly out of India&apos;s diamond and textile hub.</p>
               </div>

               <div className="space-y-8 relative">
                  <div className="flex gap-6">
                     <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                        <Mail className="w-6 h-6 text-accent" />
                     </div>
                     <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Send an Email</p>
                        <p className="text-lg font-bold">hello@omshree.corp</p>
                     </div>
                  </div>
                  <div className="flex gap-6">
                     <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                        <Phone className="w-6 h-6 text-emerald-400" />
                     </div>
                     <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Call or WhatsApp</p>
                        <p className="text-lg font-bold">+91 98765 43210</p>
                     </div>
                  </div>
                  <div className="flex gap-6">
                     <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                        <MapPin className="w-6 h-6 text-orange-400" />
                     </div>
                     <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Headquarters</p>
                        <p className="text-lg font-bold">Adajan, Surat, Gujarat 395009, India</p>
                     </div>
                  </div>
                  <div className="flex gap-6">
                     <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                        <Clock className="w-6 h-6 text-blue-400" />
                     </div>
                     <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Business Hours</p>
                        <p className="text-lg font-bold">Mon - Sat: 10AM - 6PM IST</p>
                     </div>
                  </div>
               </div>

               <div className="pt-8 border-t border-white/10 flex gap-4 relative">
                  <Link href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-primary transition-colors hover:text-white text-slate-400">
                    <Linkedin className="w-5 h-5" />
                  </Link>
                  <Link href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-primary transition-colors hover:text-white text-slate-400">
                    <Twitter className="w-5 h-5" />
                  </Link>
                  <Link href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-primary transition-colors hover:text-white text-slate-400">
                    <Facebook className="w-5 h-5" />
                  </Link>
               </div>
            </div>

            <div className="bg-white rounded-[3rem] overflow-hidden border border-slate-200 h-64 grayscale hover:grayscale-0 transition-all duration-1000 shadow-xl shadow-slate-100">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119066.41709320925!2d72.7505809!3d21.1594625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e59411d1563%3A0xfe4558290938b042!2sSurat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                 width="100%" 
                 height="100%" 
                 style={{ border: 0 }} 
                 allowFullScreen 
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade"
               />
            </div>
          </div>
        </div>

        {/* FAQs */}
        <section className="mt-32 space-y-16">
           <div className="flex items-center gap-6">
              <div className="flex-1 h-px bg-slate-200" />
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-[0.2em] flex items-center gap-3">
                 <HelpCircle className="w-6 h-6 text-primary" /> Common Questions
              </h2>
              <div className="flex-1 h-px bg-slate-200" />
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { q: 'Are these tools really free?', a: 'Yes, absolutely. We generate revenue through contextual advertising, allowing us to keep our tools free for small business owners.' },
                { q: 'Is my data safe?', a: 'We prioritize privacy. Most of our tools perform calculations client-side (in your browser), meaning your sensitive business data never even touches our servers.' },
                { q: 'Can I request a custom tool?', a: 'We love suggestions! Use the contact form and select "Feature Request". Our roadmap is driven by user needs.' },
                { q: 'Do I need to create an account?', a: 'No. All our tools are accessible instantly without registration or login, ensuring maximum speed for your workflow.' },
                { q: 'How accurate are the results?', a: 'We use official algorithms (e.g. for GST and EMI). However, always consult with a professional accountant for legal or financial finality.' }
              ].map((faq, idx) => (
                <div key={idx} className="bg-white p-8 rounded-[2rem] border border-slate-100 hover:border-primary/30 transition-all space-y-3">
                   <h4 className="text-lg font-bold text-slate-900">{faq.q}</h4>
                   <p className="text-sm text-slate-500 leading-relaxed">{faq.a}</p>
                </div>
              ))}
           </div>
        </section>
      </div>
    </div>
  );
}
