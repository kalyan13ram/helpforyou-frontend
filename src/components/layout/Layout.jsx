import React, { useState } from 'react';
import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom';
import './Layout.css';

const PDF_TOOLS = [
  { label: 'Merge PDF',        path: '/organize/merge-pdf' },
  { label: 'Split PDF',        path: '/organize/split-pdf' },
  { label: 'Compress PDF',     path: '/edit/compress-pdf' },
  { label: 'Rotate PDF',       path: '/convert/rotate-pdf' },
  { label: 'Watermark PDF',    path: '/convert/watermark-pdf' },
  { label: 'Add Page Numbers', path: '/edit/add-page-numbers' },
  { label: 'PDF to JPG',       path: '/convert/pdf-to-jpg' },
  { label: 'PDF to Word',      path: '/convert/pdf-to-word' },
  { label: 'Word to PDF',      path: '/convert/word-to-pdf' },
  { label: 'Extract Pages',    path: '/organize/extract-pages' },
  { label: 'Delete Pages',     path: '/organize/delete-pages' },
  { label: 'Reorder Pages',    path: '/organize/reorder-pages' },
  { label: 'PDF Metadata',     path: '/edit/metadata-pdf' },
  { label: 'Protect PDF',      path: '/security/protect-pdf' },
  { label: 'Unlock PDF',       path: '/security/unlock-pdf' },
];

const AI_TOOLS = [
  { label: 'Chat with PDF',       path: '/ai/pdf-chat' },
  { label: 'PDF Summarizer',      path: '/ai/pdf-summarizer' },
  { label: 'PDF Translator',      path: '/ai/pdf-translator' },
  { label: 'Text Extractor',      path: '/ai/pdf-text-extractor' },
  { label: 'PDF Comparison',      path: '/ai/pdf-comparison' },
  { label: 'ATS Resume Checker',  path: '/ai/ats-checker' },
  { label: 'Resume Analyzer',     path: '/ai/resume-analyzer' },
  { label: 'Interview Questions', path: '/ai/interview-questions' },
  { label: 'Notes Generator',     path: '/ai/notes-generator' },
  { label: 'OCR Scanner',         path: '/ai/ocr-scanner' },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pdfDropdown, setPdfDropdown] = useState(false);
  const [aiDropdown, setAiDropdown] = useState(false);

  return (
    <div className="site-wrapper">
      <header className="site-header">
        <nav className="nav-inner">
          <Link to="/" className="nav-logo" onClick={() => setMobileOpen(false)}>
            <span className="logo-icon">⚡</span>
            <span className="logo-text">HelpForYou</span>
          </Link>

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>

          <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
            <li
              className="dropdown-wrap"
              onMouseEnter={() => setPdfDropdown(true)}
              onMouseLeave={() => setPdfDropdown(false)}
            >
              <button className="nav-btn">PDF Tools ▾</button>
              {pdfDropdown && (
                <div className="dropdown-grid">
                  {PDF_TOOLS.map(t => (
                    <Link key={t.path} to={t.path} className="dropdown-item" onClick={() => { setPdfDropdown(false); setMobileOpen(false); }}>
                      {t.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>
            <li
              className="dropdown-wrap"
              onMouseEnter={() => setAiDropdown(true)}
              onMouseLeave={() => setAiDropdown(false)}
            >
              <button className="nav-btn nav-ai">✨ AI Tools ▾</button>
              {aiDropdown && (
                <div className="dropdown-grid dropdown-ai">
                  {AI_TOOLS.map(t => (
                    <Link key={t.path} to={t.path} className="dropdown-item" onClick={() => { setAiDropdown(false); setMobileOpen(false); }}>
                      {t.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>
            <li><NavLink to="/blog" className="nav-link" onClick={() => setMobileOpen(false)}>Blog</NavLink></li>
            <li><NavLink to="/about" className="nav-link" onClick={() => setMobileOpen(false)}>About</NavLink></li>
            <li><NavLink to="/contact" className="nav-link" onClick={() => setMobileOpen(false)}>Contact</NavLink></li>
          </ul>
        </nav>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">HelpForYou</span>
            <p>Free PDF tools & AI-powered document assistant. No signup needed for most tools.</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>PDF Tools</h4>
              <Link to="/organize/merge-pdf">Merge PDF</Link>
              <Link to="/organize/split-pdf">Split PDF</Link>
              <Link to="/edit/compress-pdf">Compress PDF</Link>
              <Link to="/convert/pdf-to-word">PDF to Word</Link>
              <Link to="/convert/rotate-pdf">Rotate PDF</Link>
            </div>
            <div className="footer-col">
              <h4>AI Tools</h4>
              <Link to="/ai/pdf-chat">Chat with PDF</Link>
              <Link to="/ai/pdf-summarizer">PDF Summarizer</Link>
              <Link to="/ai/ats-checker">ATS Checker</Link>
              <Link to="/ai/pdf-translator">PDF Translator</Link>
              <Link to="/ai/ocr-scanner">OCR Scanner</Link>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <Link to="/about">About</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} HelpForYou. All rights reserved. Files are deleted after 30 minutes.</p>
        </div>
      </footer>
    </div>
  );
}
