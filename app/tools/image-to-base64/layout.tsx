import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Image to Base64 Converter - Developer Assets Tool | Om Shree',
  description: 'Convert images to base64 strings for web optimization. Fast, private, and secure image processing for developers and designers.',
  keywords: ['Image to Base64', 'Base64 Converter', 'Web Optimization', 'Developer Tools'],
};

export default function ImageToBase64Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
