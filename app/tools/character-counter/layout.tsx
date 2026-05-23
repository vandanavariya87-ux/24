import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Character Counter - Precise Text Length Tool | Om Shree',
  description: 'Count characters with and without spaces instantly. Perfect for social media posts, SMS marketing, and SEO meta description limits.',
  keywords: ['Character Counter', 'Text Length Tool', 'SMS Character Count', 'Social Media Character Limit'],
};

export default function CharacterCounterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
