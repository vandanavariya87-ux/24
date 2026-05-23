import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'GST Calculator India - Precise CGST, SGST & IGST Calculator | Om Shree',
  description: 'Free online GST calculator for India. Instantly calculate GST inclusive and exclusive amounts for 5%, 12%, 18%, and 28% tax slabs. Perfect for business invoices.',
  keywords: ['GST Calculator', 'India GST', 'CGST SGST IGST', 'Inclusive GST', 'Exclusive GST', 'Tax Calculator India'],
};

export default function GstCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
