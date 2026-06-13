// components/ads/AdSidebar.jsx
import React, { useEffect, useRef } from 'react';

const PUBLISHER_ID = 'ca-pub-XXXXXXXXXXXXXXXX'; // Replace with your publisher ID
const SIDEBAR_SLOT = '5566778899'; // Replace with your sidebar ad slot ID

export default function AdSidebar() {
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    try {
      if (window.adsbygoogle) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushed.current = true;
      }
    } catch (e) {}
  }, []);

  if (process.env.NODE_ENV === 'development') {
    return (
      <div style={{
        background: '#f0f0f0',
        border: '1px dashed #ccc',
        textAlign: 'center',
        padding: '12px',
        fontSize: '12px',
        color: '#999',
        minHeight: 250,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
      }}>
        Sidebar Ad (300×250)
      </div>
    );
  }

  return (
    <div className="ad-sidebar-wrap">
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: '300px', height: '250px' }}
        data-ad-client={PUBLISHER_ID}
        data-ad-slot={SIDEBAR_SLOT}
        data-ad-format="rectangle"
      />
    </div>
  );
}
