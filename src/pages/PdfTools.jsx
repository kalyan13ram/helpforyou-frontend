import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import './PdfTools.css';

const ALL_TOOLS = [
  {
    category: 'Organize',
    color: '#2563eb',
    tools: [
      { icon: '🔗', label: 'Merge PDF',      path: '/organize/merge-pdf',    desc: 'Combine multiple PDFs into one.' },
      { icon: '✂️', label: 'Split PDF',      path: '/organize/split-pdf',    desc: 'Split by page range or extract each page.' },
      { icon: '📑', label: 'Extract Pages',  path: '/organize/extract-pages',desc: 'Pull out specific pages into a new PDF.' },
      { icon: '🗑️', label: 'Delete Pages',   path: '/organize/delete-pages', desc: 'Remove unwanted pages from your PDF.' },
      { icon: '🔀', label: 'Reorder Pages',  path: '/organize/reorder-pages',desc: 'Drag and drop to rearrange pages.' },
    ],
  },
  {
    category: 'Edit',
    color: '#059669',
    tools: [
      { icon: '🗜️', label: 'Compress PDF',      path: '/edit/compress-pdf',     desc: 'Reduce PDF file size for sharing or email.' },
      { icon: '#️⃣', label: 'Add Page Numbers',   path: '/edit/add-page-numbers', desc: 'Stamp page numbers on every page.' },
      { icon: '📝', label: 'Edit Metadata',       path: '/edit/metadata-pdf',     desc: 'View and update PDF title, author, keywords.' },
    ],
  },
  {
    category: 'Convert',
    color: '#d97706',
    tools: [
      { icon: '📝', label: 'PDF to Word',    path: '/convert/pdf-to-word',  desc: 'Convert PDF to editable .docx file.' },
      { icon: '🖼️', label: 'PDF to JPG',    path: '/convert/pdf-to-jpg',   desc: 'Convert PDF pages to high-quality images.' },
      { icon: '📄', label: 'Word to PDF',    path: '/convert/word-to-pdf',  desc: 'Convert Word documents to PDF.' },
      { icon: '🔄', label: 'Rotate PDF',     path: '/convert/rotate-pdf',   desc: 'Rotate all or specific pages.' },
      { icon: '💧', label: 'Watermark PDF',  path: '/convert/watermark-pdf',desc: 'Add a text watermark to every page.' },
    ],
  },
  {
    category: 'Security',
    color: '#dc2626',
    tools: [
      { icon: '🔒', label: 'Protect PDF', path: '/security/protect-pdf', desc: 'Add a password to your PDF.' },
      { icon: '🔓', label: 'Unlock PDF',  path: '/security/unlock-pdf',  desc: 'Remove password protection from a PDF.' },
    ],
  },
  {
    category: 'AI Tools',
    color: '#7c3aed',
    tools: [
      { icon: '🤖', label: 'Chat with PDF',        path: '/ai/pdf-chat',          desc: 'Ask any question about your PDF.' },
      { icon: '📋', label: 'PDF Summarizer',        path: '/ai/pdf-summarizer',    desc: 'Get AI summaries in multiple styles.' },
      { icon: '🌐', label: 'PDF Translator',         path: '/ai/pdf-translator',    desc: 'Translate your PDF into 50+ languages.' },
      { icon: '📜', label: 'Text Extractor',         path: '/ai/pdf-text-extractor',desc: 'Extract all text from a PDF.' },
      { icon: '📊', label: 'Compare PDFs',           path: '/ai/pdf-comparison',    desc: 'AI-powered side-by-side comparison.' },
      { icon: '✅', label: 'ATS Resume Checker',     path: '/ai/ats-checker',       desc: 'Score your resume for ATS compatibility.' },
      { icon: '👔', label: 'Resume Analyzer',        path: '/ai/resume-analyzer',   desc: 'Get detailed resume feedback.' },
      { icon: '❓', label: 'Interview Questions',     path: '/ai/interview-questions',desc: 'Generate interview Qs from your resume.' },
      { icon: '📚', label: 'Notes Generator',        path: '/ai/notes-generator',   desc: 'Turn any PDF into study notes.' },
      { icon: '🔍', label: 'OCR Scanner',            path: '/ai/ocr-scanner',       desc: 'Extract text from images and scanned PDFs.' },
    ],
  },
];

export default function PdfTools() {
  const [search, setSearch] = useState('');

  const filtered = ALL_TOOLS.map(cat => ({
    ...cat,
    tools: cat.tools.filter(t =>
      t.label.toLowerCase().includes(search.toLowerCase()) ||
      t.desc.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter(cat => cat.tools.length > 0);

  return (
    <>
      <Helmet>
        <title>All PDF & AI Tools - HelpForYou</title>
        <meta name="description" content="Browse all 25+ free PDF tools and AI document tools. Merge, split, compress, convert PDFs. AI-powered chat, summarizer, translator, ATS checker, and more." />
        <link rel="canonical" href="https://yourdomain.com/tools" />
      </Helmet>

      <div className="tools-page">
        <div className="tools-page-header">
          <h1>All Tools</h1>
          <p>25+ free tools for everything PDF and document related.</p>
          <input
            className="tools-search"
            type="text"
            placeholder="Search tools..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="tools-page-inner">
          {filtered.map(cat => (
            <section key={cat.category} className="cat-section">
              <h2 className="cat-title" style={{ borderLeftColor: cat.color }}>{cat.category}</h2>
              <div className="cat-grid">
                {cat.tools.map(t => (
                  <Link to={t.path} key={t.path} className="cat-tool-card">
                    <span className="cat-tool-icon">{t.icon}</span>
                    <div>
                      <h3>{t.label}</h3>
                      <p>{t.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
          {filtered.length === 0 && (
            <div className="tools-empty">No tools found for "{search}"</div>
          )}
        </div>
      </div>
    </>
  );
}
