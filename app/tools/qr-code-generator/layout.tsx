import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free QR Code Generator - Create Custom QR Codes | Om Shree',
  description: 'Generate custom QR codes for UPI payments, URLs, WhatsApp, and more. Free, fast, and high-resolution QR code downloads for your business.',
  keywords: ['QR Code Generator', 'UPI QR Code', 'Free QR Maker', 'Business QR Code', 'Custom QR Generator'],
};

export default function QrCodeGeneratorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
