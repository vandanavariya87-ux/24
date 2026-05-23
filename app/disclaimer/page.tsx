import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, AlertTriangle, ShieldAlert, Info, Scale, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Disclaimer | Om Shree Sales Corporation',
  description: 'Legal disclaimers regarding the performance and accuracy of tools provided by Om Shree Sales Corporation.',
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 uppercase">Disclaimer</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-[3rem] border border-slate-200 shadow-2xl p-8 md:p-16 space-y-12">
          <div className="space-y-4 border-b border-slate-100 pb-12">
            <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mb-6">
               <ShieldAlert className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta uppercase italic">
              Legal Disclaimer
            </h1>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Essential Information for Users</p>
          </div>

          <div className="prose prose-slate max-w-none">
            <div className="bg-slate-900 p-12 rounded-[3rem] text-white my-12 relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 p-8 opacity-10">
                  <AlertTriangle className="w-40 h-40" />
               </div>
               <h3 className="text-2xl font-black italic mb-6 relative">Notice to All Users</h3>
               <p className="text-slate-400 leading-relaxed font-medium relative">
                  The information provided by Om Shree Sales Corporation (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) on this website is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.
               </p>
            </div>

            <h2>1. No Professional Advice</h2>
            <p>
              The Site cannot and does not contain financial or legal advice. The financial/informational content is provided for general informational and educational purposes only and is not a substitute for professional advice.
            </p>
            <p className="font-bold text-slate-900 border-l-4 border-primary pl-6 py-2">
              Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals. We do not provide any kind of financial/legal advice. THE USE OR RELIANCE OF ANY INFORMATION CONTAINED ON THIS SITE IS SOLELY AT YOUR OWN RISK.
            </p>

            <h2>2. Calculation Disclaimers</h2>
            <p>
              Our calculators are designed to be general purpose tools and are not meant to address specific individual situations. 
            </p>
            <ul>
               <li><strong>GST Calculations:</strong> These are based on current Indian tax slabs but may not reflect dynamic changes made recently by the GST Council.</li>
               <li><strong>EMI & Loan Tênures:</strong> These are estimates based on standard amortization formulas. Banks may use different compounding methods that result in minor variances.</li>
               <li><strong>Currency Rates:</strong> Exchange rates are approximate and provided for reference. They should not be used for actual trading or transaction finality.</li>
            </ul>

            <h2>3. External Links Disclaimer</h2>
            <p>
              The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability or completeness by us.
            </p>

            <h2>4. Affiliate & Advertisements Disclaimer</h2>
            <p>
              This Site may contain links to affiliate websites, and we receive an affiliate commission for any purchases made by you on the affiliate website using such links. 
            </p>
            <p>
               We also participate in <strong>Google AdSense</strong>. The presence of an advertisement on our site does not constitute an endorsement of the product or service being advertised. We are not responsible for the content of third-party advertisements.
            </p>

            <h2>5. Errors and Omissions Disclaimer</h2>
            <p>
              While we have made every attempt to ensure that the information contained in this site has been obtained from reliable sources, Om Shree Sales Corporation is not responsible for any errors or omissions, or for the results obtained from the use of this information.
            </p>

            <h2>6. Limitation of Liability</h2>
            <p>
              Under no circumstance shall we have any liability to you for any loss or damage of any kind incurred as a result of the use of the site or reliance on any information provided on the site.
            </p>

            <div className="pt-12 border-t border-slate-100 flex items-center justify-between">
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Questions?</p>
               <Link href="/contact" className="px-10 py-4 bg-primary text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:shadow-xl hover:shadow-primary/30 transition-all">
                  Contact Support
               </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
