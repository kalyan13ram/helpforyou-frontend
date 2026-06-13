import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us - HelpForYou</title>
        <meta name="description" content="Learn about HelpForYou — the free online PDF tools and AI document assistant. Our mission is to make working with PDFs simple and accessible to everyone." />
        <link rel="canonical" href="https://yourdomain.com/about" />
      </Helmet>
      <div className="legal-page">
        <h1>About HelpForYou</h1>
        <p style={{ fontSize: 18, color: '#475569', marginBottom: 32, lineHeight: 1.8 }}>
          We believe working with PDFs shouldn't require expensive software, complex installs, or a computer science degree.
        </p>

        <h2>Our Mission</h2>
        <p>HelpForYou was built on a simple idea: give everyone access to powerful PDF and document tools, completely free. Whether you're a student merging lecture notes, a professional compressing reports for email, or a job seeker optimizing your resume — we've built the tools you need.</p>

        <h2>What We Offer</h2>
        <p>We provide two categories of tools:</p>
        <ul>
          <li><strong>PDF Tools</strong> — Merge, split, compress, rotate, watermark, convert, and organize your PDF files. No software needed. All processing happens in the cloud.</li>
          <li><strong>AI Tools</strong> — Powered by GPT-4o, our AI tools let you chat with your documents, get instant summaries, translate to 50+ languages, check your resume against ATS systems, generate study notes, and much more.</li>
        </ul>

        <h2>Privacy First</h2>
        <p>We take your privacy seriously. Files you upload are processed securely and automatically deleted from our servers within 30 minutes. We never read, share, or sell the contents of your documents. All transfers happen over HTTPS.</p>

        <h2>Our Technology</h2>
        <p>HelpForYou is built using modern, fast technology: a React frontend for a smooth user experience, a Node.js backend for reliable PDF processing, and OpenAI's GPT-4o for our AI features. Our infrastructure is designed for speed, reliability, and security.</p>

        <h2>Free Forever</h2>
        <p>Our tools are free because we believe in accessible software. We sustain our free service through non-intrusive advertising via Google AdSense. We are committed to keeping our core tools free for everyone.</p>

        <h2>Contact</h2>
        <p>Have a question, feedback, or want to suggest a new tool? We'd love to hear from you. Reach us at <a href="mailto:hello@yourdomain.com">hello@yourdomain.com</a> or use our <a href="/contact">contact form</a>.</p>
      </div>
    </>
  );
}
