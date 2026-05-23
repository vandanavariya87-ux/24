import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Secure Password Generator - Random String Creator | Om Shree',
  description: 'Generate highly secure, random passwords for your online accounts. Privacy-first, browser-based password generation for your business data safety.',
  keywords: ['Password Generator', 'Secure Password', 'Random Password Maker', 'Cyber Security Tool'],
};

export default function PasswordGeneratorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
