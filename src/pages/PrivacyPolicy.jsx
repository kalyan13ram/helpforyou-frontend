// pages/PrivacyPolicy.jsx
import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy - HelpForYou</title>
        <meta name="description" content="HelpForYou Privacy Policy. Learn how we collect, use, and protect your data." />
        <link rel="canonical" href="https://yourdomain.com/privacy-policy" />
      </Helmet>
      <div className="legal-page">
        <h1>Privacy Policy</h1>
        <p><em>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</em></p>

        <h2>1. Introduction</h2>
        <p>Welcome to HelpForYou ("we," "our," or "us"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website helpforyou.com and use our online tools and services.</p>

        <h2>2. Information We Collect</h2>
        <h3>Files You Upload</h3>
        <p>When you use our PDF or AI tools, you may upload files to our servers for processing. These files are processed temporarily and automatically deleted from our servers within 30 minutes of upload. We do not read, store, or share the contents of your uploaded documents.</p>
        
        <h3>Usage Data</h3>
        <p>We automatically collect certain information when you visit our website, including IP address (anonymized), browser type and version, pages visited, time spent on pages, and referring URLs. This data is used solely for analytics and improving our services.</p>

        <h3>Cookies</h3>
        <p>We use cookies for: (1) analytics (Google Analytics), (2) advertising (Google AdSense), and (3) remembering your preferences. You can control cookie settings through your browser.</p>

        <h2>3. How We Use Your Information</h2>
        <ul>
          <li>To provide and maintain our services</li>
          <li>To process your uploaded files using our tools</li>
          <li>To display relevant advertisements through Google AdSense</li>
          <li>To analyze website traffic and improve user experience</li>
          <li>To comply with legal obligations</li>
        </ul>

        <h2>4. Google AdSense and Third-Party Advertising</h2>
        <p>We use Google AdSense to display advertisements. Google uses cookies (including the DoubleClick cookie) to serve ads based on your prior visits to our website and other websites. You may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</p>
        <p>Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to our site and/or other sites on the Internet. For more information, visit <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google's advertising policies</a>.</p>

        <h2>5. Google Analytics</h2>
        <p>We use Google Analytics to analyze website traffic. Google Analytics collects data anonymously and reports website trends. For more information, see <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google's Privacy Policy</a>. You can opt out using the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a>.</p>

        <h2>6. Data Security</h2>
        <p>We implement appropriate technical and organizational measures to protect your information against unauthorized access, alteration, disclosure, or destruction. Uploaded files are transmitted over HTTPS and deleted automatically after processing.</p>

        <h2>7. Children's Privacy</h2>
        <p>Our services are not directed to individuals under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.</p>

        <h2>8. Your Rights</h2>
        <p>Depending on your location, you may have the right to: access, correct, or delete your personal data; object to or restrict processing; data portability; and lodge a complaint with a supervisory authority.</p>

        <h2>9. Changes to This Policy</h2>
        <p>We may update this Privacy Policy periodically. We will notify you of changes by updating the "Last updated" date. Continued use of our services after changes constitutes acceptance of the updated policy.</p>

        <h2>10. Contact Us</h2>
        <p>If you have questions about this Privacy Policy, please contact us at: <a href="mailto:privacy@yourdomain.com">privacy@yourdomain.com</a></p>
      </div>
    </>
  );
}
