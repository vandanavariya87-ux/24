import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Business Name Generator - Brand Naming Tool | Om Shree',
  description: 'Generate unique and brandable business names using AI. Perfect for startups and new enterprises looking for creative naming ideas.',
  keywords: ['Business Name Generator', 'AI Startup Naming', 'Brand Name Generator', 'Creative Business Names', 'Startup Tools'],
};

export default function BusinessNameGeneratorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
