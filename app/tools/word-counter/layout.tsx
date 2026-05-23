import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Professional Word Counter - Real-time Text Analysis | Om Shree',
  description: 'Count words, characters, and sentences in real-time. Analyze keyword density and estimate reading time for your content and SEO needs.',
  keywords: ['Word Counter', 'Character Counter', 'Text Analysis', 'SEO Content Tool', 'Reading Time Calculator'],
};

export default function WordCounterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
