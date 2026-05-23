import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Gavel, Scale, AlertOctagon, FileText, Globe, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service | Om Shree Sales Corporation',
  description: 'The terms and conditions for using the Om Shree Sales Corporation website and its suite of free business tools.',
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 uppercase">Terms of Service</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-[3rem] border border-slate-200 shadow-2xl p-8 md:p-16 space-y-12">
          <div className="space-y-4 border-b border-slate-100 pb-12">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
               <Gavel className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta uppercase italic">
              Terms of Service
            </h1>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Last Updated: January 1, 2025</p>
          </div>

          <div className="prose prose-slate max-w-none">
            <p className="lead text-lg text-slate-600 font-medium italic border-l-4 border-primary pl-6">
              By accessing or using the suite of tools and services provided by Om Shree Sales Corporation, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.
            </p>

            <h2>1. Acceptance of Terms</h2>
            <p>
              These Terms of Service (&quot;Terms&quot;) govern your access to and use of the Om Shree Sales Corporation website (&quot;Site&quot;) and the various business tools, calculators, and content provided thereon (collectively, the &quot;Services&quot;). By using our Site, you verify that you have reached the age of majority in your jurisdiction or have parental consent to use these Services.
            </p>

            <h2>2. License to Use</h2>
            <p>
              We grant you a personal, worldwide, royalty-free, non-assignable, and non-exclusive license to use the software provided to you by us as part of the Services. This license is for the sole purpose of enabling you to use and enjoy the benefit of the Services as provided by Om Shree, in the manner permitted by these Terms.
            </p>

            <h2>3. Disclaimer of Calculation Accuracy</h2>
            <div className="bg-red-50 p-8 rounded-[2rem] border border-red-100 my-8">
               <div className="flex items-center gap-3 text-red-700 font-black uppercase tracking-widest text-xs mb-3">
                  <AlertOctagon className="w-4 h-4" /> Crucial Disclaimer
               </div>
               <p className="text-red-900 font-medium m-0">
                  All results produced by our calculators, including but not limited to GST calculations, Loan EMIs, Profit/Loss counts, and ROI estimations, are provided for <strong>referential and informational purposes only</strong>. While we strive for mathematical perfection, Om Shree Sales Corporation makes no guarantees regarding the legal or financial accuracy of these outputs. Users are strictly advised to consult with a qualified Chartered Accountant (CA), Tax Professional, or Financial Advisor before making binding business decisions.
               </p>
            </div>

            <h2>4. Prohibited Uses</h2>
            <p> You agree not to engage in any of the following prohibited activities: </p>
            <ul>
               <li>Using the Services for any illegal purpose or to violate any local, state, national, or international laws.</li>
               <li>Attempting to scrape, crawl, or otherwise automate data collection from our Site without express written permission.</li>
               <li>Modifying, reverse engineering, or attempting to extract the source code of our tools.</li>
               <li>Using our tools to generate fraudulent or misleading business documentation.</li>
               <li>Interfering with the security features of the site.</li>
            </ul>

            <h2>5. Intellectual Property</h2>
            <p>
              The Site and its original content, features, and functionality are and will remain the exclusive property of Om Shree Sales Corporation and its licensors. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of Om Shree Sales Corporation.
            </p>

            <h2>6. Limitation of Liability</h2>
            <p>
              In no event shall Om Shree Sales Corporation, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
            </p>
            <ul>
               <li>Your access to or use of or inability to access or use the Services.</li>
               <li>Any conduct or content of any third party on the Services.</li>
               <li>Any content obtained from the Services.</li>
               <li>Unauthorized access, use or alteration of your transmissions or content.</li>
            </ul>

            <h2>7. Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of <strong>India</strong>, without regard to its conflict of law provisions. Any legal action or proceeding arising under these Terms will be brought exclusively in the courts located in <strong>Surat, Gujarat, India</strong>.
            </p>

            <h2>8. Indemnification</h2>
            <p>
               You agree to defend, indemnify and hold harmless Om Shree Sales Corporation and its licensee and licensors, and their employees, contractors, agents, officers and directors, from and against any and all claims, damages, obligations, losses, liabilities, costs or debt, and expenses (including but not limited to attorney&apos;s fees), resulting from or arising out of a) your use and access of the Service, or b) a breach of these Terms.
            </p>

            <h2>9. Termination</h2>
            <p>
              We may terminate or suspend your access to the Services immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
            </p>

            <div className="pt-12 border-t border-slate-100 space-y-6">
               <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Questions about our Terms?</h4>
               <p className="text-sm text-slate-500">Please reach out to our legal department at: <span className="font-bold text-primary">legal@omshree.corp</span></p>
               <div className="flex gap-4">
                  <Link href="/privacy-policy" className="text-xs font-bold text-slate-400 hover:text-primary transition-colors underline">View Privacy Policy</Link>
                  <Link href="/disclaimer" className="text-xs font-bold text-slate-400 hover:text-primary transition-colors underline">View Disclaimer</Link>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
