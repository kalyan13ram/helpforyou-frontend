// pages/TermsAndConditions.jsx
import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function TermsAndConditions() {
  return (
    <>
      <Helmet>
        <title>Terms and Conditions - HelpForYou</title>
        <meta name="description" content="HelpForYou Terms and Conditions of Service." />
        <link rel="canonical" href="https://yourdomain.com/terms-and-conditions" />
      </Helmet>
      <div className="legal-page">
        <h1>Terms and Conditions</h1>
        <p><em>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</em></p>

        <h2>1. Acceptance of Terms</h2>
        <p>By accessing and using HelpForYou ("Service"), you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our Service.</p>

        <h2>2. Description of Service</h2>
        <p>HelpForYou provides free online tools for PDF manipulation (merge, split, compress, convert) and AI-powered document analysis (summarization, translation, chat, comparison). Some features may require registration or have usage limits.</p>

        <h2>3. Acceptable Use</h2>
        <p>You agree to use our Service only for lawful purposes. You must not:</p>
        <ul>
          <li>Upload files containing malware, viruses, or malicious code</li>
          <li>Upload copyrighted materials you do not have rights to process</li>
          <li>Attempt to reverse engineer, hack, or disrupt our services</li>
          <li>Use automated tools to overload our servers (scraping, DDoS)</li>
          <li>Upload illegal content including but not limited to CSAM</li>
        </ul>

        <h2>4. File Processing and Privacy</h2>
        <p>Files uploaded for processing are temporarily stored on our secure servers and automatically deleted within 30 minutes. We do not claim ownership of your files. You retain all rights to your content.</p>

        <h2>5. Free Service and Advertisements</h2>
        <p>Our basic tools are provided free of charge and are supported by advertising revenue from Google AdSense. By using our Service, you consent to the display of advertisements. We are not responsible for the content of third-party advertisements.</p>

        <h2>6. Disclaimer of Warranties</h2>
        <p>THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. We do not guarantee that the Service will be error-free, uninterrupted, or meet your specific requirements. AI-generated content (summaries, translations, analysis) should be reviewed and verified before reliance.</p>

        <h2>7. Limitation of Liability</h2>
        <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, HELPFORYOU SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF DATA, RESULTING FROM YOUR USE OF THE SERVICE.</p>

        <h2>8. Intellectual Property</h2>
        <p>The HelpForYou name, logo, and website design are our intellectual property. Our tools and code are proprietary. You may not copy, reproduce, or distribute our platform without written permission.</p>

        <h2>9. Modifications to Service</h2>
        <p>We reserve the right to modify, suspend, or discontinue the Service at any time without notice. We may also update these Terms at any time. Continued use of the Service constitutes acceptance of updated Terms.</p>

        <h2>10. Governing Law</h2>
        <p>These Terms shall be governed by the laws of [Your Jurisdiction], without regard to its conflict of law provisions.</p>

        <h2>11. Contact</h2>
        <p>Questions about these Terms? Contact us at: <a href="mailto:legal@yourdomain.com">legal@yourdomain.com</a></p>
      </div>
    </>
  );
}
