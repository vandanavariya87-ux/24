import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Currency Converter - Global Exchange Rates | Om Shree',
  description: 'Convert between Indian Rupee (INR) and 150+ global currencies with real-time exchange rates. Perfect for exporters and international business.',
  keywords: ['Currency Converter', 'INR to USD', 'Forex Rates', 'Exchange Rate Calculator', 'Global Business Tools'],
};

export default function CurrencyConverterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
