import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import './Home.css';

const POPULAR_TOOLS = [
  { icon: '🔗', label: 'Merge PDF',        path: '/organize/merge-pdf',   desc: 'Combine multiple PDFs into one file instantly.' },
  { icon: '✂️', label: 'Split PDF',        path: '/organize/split-pdf',   desc: 'Split a PDF into separate files by page range.' },
  { icon: '🗜️', label: 'Compress PDF',     path: '/edit/compress-pdf',    desc: 'Reduce PDF file size without losing quality.' },
  { icon: '📝', label: 'PDF to Word',      path: '/convert/pdf-to-word',  desc: 'Convert PDF documents to editable Word files.' },
  { icon: '🔄', label: 'Rotate PDF',       path: '/convert/rotate-pdf',   desc: 'Rotate pages to any angle in one click.' },
  { icon: '💧', label: 'Watermark PDF',    path: '/convert/watermark-pdf',desc: 'Add a custom text watermark to every page.' },
  { icon: '🤖', label: 'Chat with PDF',    path: '/ai/pdf-chat',          desc: 'Ask questions about any PDF using AI.' },
  { icon: '📋', label: 'Summarize PDF',    path: '/ai/pdf-summarizer',    desc: 'Get concise AI summaries of any document.' },
  { icon: '✅', label: 'ATS Checker',      path: '/ai/ats-checker',       desc: 'Check your resume against ATS systems for free.' },
  { icon: '🌐', label: 'Translate PDF',    path: '/ai/pdf-translator',    desc: 'Translate PDF content into any language using AI.' },
  { icon: '🔍', label: 'OCR Scanner',      path: '/ai/ocr-scanner',       desc: 'Extract text from images and scanned documents.' },
  { icon: '📊', label: 'Compare PDFs',     path: '/ai/pdf-comparison',    desc: 'Highlight differences between two PDF files.' },
];

const FEATURES = [
  { icon: '🔒', title: 'Secure & Private',   desc: 'Files are processed on our servers and permanently deleted within 30 minutes. We never read your documents.' },
  { icon: '⚡', title: 'Fast Processing',     desc: 'PDF operations complete in seconds. AI tools powered by GPT-4o return results in under 30 seconds.' },
  { icon: '🆓', title: 'Free to Use',         desc: 'All PDF tools are completely free. AI tools are free with generous daily limits. No credit card needed.' },
  { icon: '📱', title: 'Works Everywhere',    desc: 'Fully responsive — works on desktop, tablet, and mobile. No software to install, just a browser.' },
];

const STATS = [
  { number: '25+',    label: 'Free tools' },
  { number: '50MB',   label: 'Max file size' },
  { number: '99%',    label: 'Uptime' },
  { number: 'GPT-4o', label: 'AI engine' },
];

export default function Home() {
  return (
    <>
      <Helmet>
        <title>HelpForYou - Free PDF Tools & AI Document Assistant</title>
        <meta name="description" content="Free online PDF tools and AI-powered document tools. Merge, split, compress PDFs. Chat with PDF, summarize, translate using AI. No signup required." />
        <link rel="canonical" href="https://yourdomain.com/" />
      </Helmet>

      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-badge">✨ GPT-4o Powered AI Tools</div>
          <h1 className="hero-title">
            Your PDF, <span className="hero-accent">Done Right</span>
          </h1>
          <p className="hero-sub">
            25+ free online tools to merge, split, compress, convert, and analyze PDFs — powered by AI.
            No signup required. Files deleted in 30 minutes.
          </p>
          <div className="hero-ctas">
            <Link to="/organize/merge-pdf" className="btn-primary">Merge PDF →</Link>
            <Link to="/ai/pdf-chat" className="btn-secondary">Chat with PDF ✨</Link>
          </div>
          <div className="hero-stats">
            {STATS.map(s => (
              <div key={s.label} className="stat">
                <strong>{s.number}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Tools Grid ──────────────────────────────────────────── */}
      <section className="tools-section">
        <div className="section-inner">
          <h2 className="section-title">Popular Tools</h2>
          <p className="section-sub">Everything you need to work with PDFs, powered by the web.</p>
          <div className="tools-grid">
            {POPULAR_TOOLS.map(t => (
              <Link to={t.path} key={t.path} className="tool-card">
                <span className="tool-card-icon">{t.icon}</span>
                <h3>{t.label}</h3>
                <p>{t.desc}</p>
                <span className="tool-card-arrow">→</span>
              </Link>
            ))}
          </div>
          <div className="tools-cta">
            <Link to="/tools" className="btn-outline">View all 25+ tools →</Link>
          </div>
        </div>
      </section>

      {/* ─── Features ─────────────────────────────────────────────── */}
      <section className="features-section">
        <div className="section-inner">
          <h2 className="section-title">Why HelpForYou?</h2>
          <div className="features-grid">
            {FEATURES.map(f => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AI Spotlight ─────────────────────────────────────────── */}
      <section className="ai-section">
        <div className="section-inner ai-inner">
          <div className="ai-text">
            <div className="ai-badge">✨ AI-Powered</div>
            <h2>Talk to your documents</h2>
            <p>
              Upload any PDF and ask questions in plain English. HelpForYou uses GPT-4o to understand
              your document and give accurate, contextual answers — perfect for research, contracts, textbooks, and reports.
            </p>
            <ul className="ai-features">
              <li>✅ Ask any question about your document</li>
              <li>✅ Summarize in multiple styles</li>
              <li>✅ Translate to 50+ languages</li>
              <li>✅ Extract structured text</li>
              <li>✅ ATS resume scoring</li>
            </ul>
            <Link to="/ai/pdf-chat" className="btn-ai">Try AI Chat →</Link>
          </div>
          <div className="ai-visual">
            <div className="chat-demo">
              <div className="chat-msg user">What are the key conclusions of this report?</div>
              <div className="chat-msg bot">Based on the document, the three key conclusions are: (1) Revenue grew 23% YoY driven by enterprise sales... (2) Customer retention improved to 94%... (3) The board recommends expanding to two new markets in Q3.</div>
              <div className="chat-msg user">What's the recommended Q3 budget?</div>
              <div className="chat-msg bot typing"><span /><span /><span /></div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─────────────────────────────────────────────────── */}
      <section className="cta-section">
        <div className="section-inner cta-inner">
          <h2>Start for free — no account needed</h2>
          <p>Pick a tool and get started immediately. Your files are private, secure, and never stored.</p>
          <div className="hero-ctas">
            <Link to="/organize/merge-pdf" className="btn-primary">Merge PDF →</Link>
            <Link to="/tools" className="btn-secondary">Browse all tools</Link>
          </div>
        </div>
      </section>
    </>
  );
}
