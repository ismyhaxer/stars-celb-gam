import { loadAdSenseScript } from '@/components/GoogleAd';
import { useState, useCallback, useEffect } from 'react';

interface AdSenseHook {
  isAdLoading: boolean;
  showRewardedAd: () => Promise<boolean>;
  isAdSenseLoaded: boolean;
}

export const useGoogleAdSense = (): AdSenseHook => {
  const [isAdLoading, setIsAdLoading] = useState(false);
  const [isAdSenseLoaded, setIsAdSenseLoaded] = useState(false);

  useEffect(() => {
    loadAdSenseScript();
    
    const checkAdSense = () => {
      if (window.adsbygoogle) {
        setIsAdSenseLoaded(true);
      } else {
        setTimeout(checkAdSense, 100);
      }
    };
    
    checkAdSense();
  }, []);

  const showRewardedAd = useCallback(async (): Promise<boolean> => {
    setIsAdLoading(true);
    
    try {
      // Simulate watching an ad
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // 🔧 FIX: Increase success rate to 95% so hint failure is rare
      const adSuccess = Math.random() > 0.05; // Was 0.1, now 0.05 for better success rate
      
      return adSuccess;
    } catch (error) {
      console.error('Google AdSense error:', error);
      return false;
    } finally {
      setIsAdLoading(false);
    }
  }, []);

  return {
    isAdLoading,
    showRewardedAd,
    isAdSenseLoaded
  };
};