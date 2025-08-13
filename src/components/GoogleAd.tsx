// 🔧 CREATE THIS FILE: src/components/GoogleAd.tsx
import React, { useEffect } from 'react';

interface GoogleAdProps {
  client: string;
  slot: string;
  style?: React.CSSProperties;
  format?: string;
  responsive?: boolean;
  className?: string;
}

export const GoogleAd: React.FC<GoogleAdProps> = ({
  client,
  slot,
  style = { display: 'block' },
  format = 'auto',
  responsive = true,
  className = ''
}) => {
  useEffect(() => {
    try {
      if (window.adsbygoogle && window.adsbygoogle.push) {
        window.adsbygoogle.push({});
      }
    } catch (error) {
      console.error('AdSense error:', error);
    }
  }, []);

  return (
    <div className={`google-ad-container ${className}`}>
      <ins
        className="adsbygoogle"
        style={style}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive.toString()}
      />
    </div>
  );
};

// 🔧 EXPORT: Function to load AdSense script
export const loadAdSenseScript = () => {
  if (document.getElementById('adsense-script')) return;

  const script = document.createElement('script');
  script.id = 'adsense-script';
  script.async = true;
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${import.meta.env.VITE_GOOGLE_ADSENSE_CLIENT_ID}`;
  script.crossOrigin = 'anonymous';
  document.head.appendChild(script);
};

// 🔧 GLOBAL TYPES: Declare for TypeScript
declare global {
  interface Window {
    adsbygoogle: any[];
  }
}