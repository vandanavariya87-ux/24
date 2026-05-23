import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Email Subject Line Generator - Catchy Headlines | Om Shree',
  description: 'Boost your email open rates with AI-generated subject lines. Create professional and engaging headlines using advanced AI for your marketing campaigns.',
  keywords: ['AI Email Subject', 'Email Marketing', 'Subject Line Generator', 'Email Headlines', 'Marketing AI'],
};

export default function AiEmailSubjectLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
