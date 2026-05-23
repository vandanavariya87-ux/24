import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, ShieldCheck, Mail, Lock, Eye, Globe, Database, Cookie } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | Om Shree Sales Corporation',
  description: 'Our privacy commitments and how we handle data. Learn more about our privacy-first approach and use of cookies.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 uppercase">Privacy Policy</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-[3rem] border border-slate-200 shadow-2xl p-8 md:p-16 space-y-12">
          <div className="space-y-4 border-b border-slate-100 pb-12">
            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
               <ShieldCheck className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-plus-jakarta">
              Privacy Policy
            </h1>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Effective Date: January 1, 2025</p>
          </div>

          <div className="prose prose-slate max-w-none prose-h2:text-2xl prose-h2:font-black prose-h2:uppercase prose-h2:tracking-tight prose-h2:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600">
            <p>
              At Om Shree Sales Corporation (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, and safeguard the data you provide when using our website and digital tools.
            </p>

            <h2>1. Introduction</h2>
            <p>
              We operate an online platform providing free business utilities, calculators, and information for entrepreneurs and individuals in India and worldwide. We value the trust you place in us and recognize the importance of secure transactions and information privacy. This policy is compliant with the IT Act, 2000 and the GDPR (General Data Protection Regulation) where applicable.
            </p>

            <h2>2. Information We Collect</h2>
            <p> We collect information in two main ways: </p>
            <ul>
              <li><strong>Directly from you:</strong> Through contact forms, feature requests, or email communications. This may include your name, email address, and the content of your message.</li>
              <li><strong>Automatically:</strong> We use cookies and similar tracking technologies to track the activity on our Service and hold certain information. This includes your IP address, browser type, device information, and pages visited.</li>
            </ul>

            <h2>3. Privacy-First Tool Processing</h2>
            <p>
              A core pillar of our platform is <strong>Client-Side Computation</strong>. For the majority of our tools (including GST calculators, EMI planners, and Word counters), the actual calculation happens within your web browser using JavaScript.
            </p>
            <p>
              <strong>What this means:</strong> Your sensitive financial data, invoice details, or private text are processed locally on your device. This data is <strong>never transmitted to our servers</strong> or stored in any database.
            </p>

            <h2>4. Cookies and Advertising</h2>
            <p>
              We use <strong>Google AdSense</strong> to serve advertisements on our site. Google, as a third-party vendor, uses cookies to serve ads on our site. Google&apos;s use of advertising cookies enables it and its partners to serve ads to our users based on their visit to our sites and/or other sites on the Internet.
            </p>
            <ul>
               <li>Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" className="text-primary font-bold">Ads Settings</a>.</li>
               <li>We also use <strong>Google Analytics</strong> to understand site traffic and user behavior. This data is anonymized and used solely to improve our tool offerings.</li>
            </ul>

            <h2>5. How We Use Information</h2>
            <p> We use the information we collect to: </p>
            <ul>
              <li>Provide, operate, and maintain our tools.</li>
              <li>Improve, personalize, and expand our website features.</li>
              <li>Understand and analyze how you use our website.</li>
              <li>Develop new products, services, features, and functionality.</li>
              <li>Communicate with you, either directly or through one of our partners, for customer service or to provide you with updates.</li>
              <li>Find and prevent fraud.</li>
            </ul>

            <h2>6. Data Protection and Security</h2>
            <p>
              The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security. We use SSL encryption (HTTPS) across our entire site to protect data in transit.
            </p>

            <h2>7. Your Data Protection Rights</h2>
            <p> You have the following rights regarding your data: </p>
            <ul>
              <li><strong>The right to access:</strong> You have the right to request copies of your personal data.</li>
              <li><strong>The right to rectification:</strong> You have the right to request that we correct any information you believe is inaccurate.</li>
              <li><strong>The right to erasure:</strong> You have the right to request that we erase your personal data, under certain conditions.</li>
              <li><strong>The right to restrict processing:</strong> You have the right to request that we restrict the processing of your personal data.</li>
            </ul>

            <h2>8. Indian IT Act Compliance</h2>
            <p>
              In accordance with Information Technology Act 2000 and rules made there under, the name and contact details of the Grievance Officer are provided below:
            </p>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 italic">
               <p className="m-0 font-bold text-slate-900">Grievance Officer:</p>
               <p className="m-0 text-primary">Amit Varma</p>
               <p className="m-0">Om Shree Sales Corporation</p>
               <p className="m-0">Email: complaints@omshree.corp</p>
            </div>

            <h2>9. Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
            </p>

            <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row gap-8 items-center justify-between">
               <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-slate-400" />
                  <p className="text-sm font-bold text-slate-500 m-0">Contact us regarding privacy: privacy@omshree.corp</p>
               </div>
               <Link href="/" className="px-8 py-3 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-colors">
                  Return Home
               </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
