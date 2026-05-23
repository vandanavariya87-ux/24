'use client';

import { useEffect, useRef, useState } from 'react';

interface AdUnitProps {
  variant?: 'banner' | 'rectangle' | 'in-article' | 'sidebar';
  className?: string;
  slot?: string;
}

export default function AdUnit({ variant = 'rectangle', className, slot }: AdUnitProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID || 'ca-pub-4714836475475517';

  useEffect(() => {
    // AdSense banners are disabled per user request
    if (variant === 'banner') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (adRef.current) {
      observer.observe(adRef.current);
    }

    return () => observer.disconnect();
  }, [variant]);

  // Handle banner removal centrally
  if (variant === 'banner') return null;

  const getDimensions = () => {
    switch (variant) {
      case 'rectangle':
        return 'w-[336px] h-[280px] mx-auto';
      case 'sidebar':
        return 'w-full min-h-[250px] h-auto';
      case 'in-article':
        return 'w-full h-auto';
      default:
        return 'w-full h-auto';
    }
  };

  return (
    <div 
      ref={adRef}
      className={`relative bg-slate-50 border border-slate-100 rounded-lg overflow-hidden flex flex-col items-center justify-center ${getDimensions()} ${className}`}
    >
      {process.env.NODE_ENV === 'development' ? (
        <div className="text-center p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 italic">Advertisement</p>
          <div className="bg-slate-100 border border-dashed border-slate-300 rounded px-4 py-8">
            <p className="text-slate-500 font-medium text-sm">AdSense Unit</p>
            <p className="text-slate-400 text-xs mt-1">336x280 Rectangle</p>
          </div>
        </div>
      ) : (
        isVisible && (
          <>
            <p className="absolute top-1 right-2 text-[8px] text-slate-300 uppercase tracking-tight">ADVERTISEMENT</p>
            <ins
              className="adsbygoogle"
              style={{ display: 'block' }}
              data-ad-client={adsenseId}
              data-ad-slot={slot || '1234567890'}
              data-ad-format="auto"
              data-full-width-responsive="true"
            />
            <script
              dangerouslySetInnerHTML={{
                __html: '(adsbygoogle = window.adsbygoogle || []).push({});',
              }}
            />
          </>
        )
      )}
    </div>
  );
}
