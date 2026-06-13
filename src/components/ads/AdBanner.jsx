// components/ads/AdBanner.jsx
// Google AdSense display ad units
import React, { useEffect, useRef } from 'react';

// Replace these with your actual AdSense ad slot IDs after approval
const AD_SLOTS = {
  top:    { slot: '1234567890', format: 'auto', style: { minHeight: 90 } },
  mid:    { slot: '0987654321', format: 'auto', style: { minHeight: 90 } },
  bottom: { slot: '1122334455', format: 'auto', style: { minHeight: 90 } },
};

const PUBLISHER_ID = 'ca-pub-XXXXXXXXXXXXXXXX'; // Replace with your publisher ID

export default function AdBanner({ slot = 'top' }) {
  const adRef = useRef(null);
  const pushed = useRef(false);
  const config = AD_SLOTS[slot] || AD_SLOTS.top;

  useEffect(() => {
    if (pushed.current) return;
    try {
      if (window.adsbygoogle) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushed.current = true;
      }
    } catch (e) {
      // AdSense not loaded (dev environment)
    }
  }, []);

  // In development, show a placeholder
  if (process.env.NODE_ENV === 'development') {
    return (
      <div style={{
        background: '#f0f0f0',
        border: '1px dashed #ccc',
        textAlign: 'center',
        padding: '8px',
        fontSize: '12px',
        color: '#999',
        margin: '16px 0',
        minHeight: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        Ad Slot: {slot} ({config.slot})
      </div>
    );
  }

  return (
    <div ref={adRef} className="ad-banner" style={{ margin: '16px 0', ...config.style }}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', ...config.style }}
        data-ad-client={PUBLISHER_ID}
        data-ad-slot={config.slot}
        data-ad-format={config.format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
