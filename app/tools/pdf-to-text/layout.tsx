import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PDF to Text Converter - Extract Text from Documents | Om Shree',
  description: 'Fast and secure extraction of raw text from PDF files. No registration required. Perfect for data analysis and document management.',
  keywords: ['PDF to Text', 'Extract Text PDF', 'PDF Converter', 'Document Extraction tool'],
};

export default function PdfToTextLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
