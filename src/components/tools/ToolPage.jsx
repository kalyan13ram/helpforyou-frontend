// components/tools/ToolPage.jsx
// Base wrapper for all tool pages — handles SEO, ad slots, upload UI, results
import React, { useState, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import AdBanner from '../ads/AdBanner';
import AdSidebar from '../ads/AdSidebar';

export default function ToolPage({
  title,
  description,
  keywords,
  canonical,
  acceptedFiles = { 'application/pdf': ['.pdf'] },
  maxFiles = 1,
  onProcess,          // async fn(files, options) => { download?: true, result?: string }
  options = null,     // JSX for tool-specific options (rotation, language, etc.)
  resultType = 'text', // 'text' | 'download'
  processLabel = 'Process',
  icon = '📄',
  schemaType = 'SoftwareApplication',
}) {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const onDrop = useCallback(accepted => {
    setFiles(accepted);
    setResult(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedFiles,
    maxFiles,
    maxSize: 50 * 1024 * 1024,
    onDropRejected: (rejected) => {
      const err = rejected[0]?.errors[0];
      if (err?.code === 'file-too-large') toast.error('File too large. Max 50MB.');
      else toast.error(err?.message || 'Invalid file type.');
    },
  });

  const handleProcess = async () => {
    if (!files.length) return toast.error('Please upload a file first.');
    setLoading(true);
    try {
      const res = await onProcess(files);
      if (res?.result !== undefined) setResult(res.result);
      if (res?.downloaded) toast.success('File downloaded successfully!');
    } catch (err) {
      toast.error(err?.response?.data?.error || err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{title} - HelpForYou</title>
        <meta name="description" content={description} />
        {keywords && <meta name="keywords" content={keywords} />}
        {canonical && <link rel="canonical" href={`https://yourdomain.com${canonical}`} />}
        <meta property="og:title" content={`${title} - HelpForYou`} />
        <meta property="og:description" content={description} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": schemaType,
          "name": title,
          "description": description,
          "url": `https://yourdomain.com${canonical || '/'}`,
          "applicationCategory": "UtilitiesApplication",
          "operatingSystem": "Web",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        })}</script>
      </Helmet>

      <div className="tool-page-layout">
        {/* Main content */}
        <main className="tool-main">
          {/* Top banner ad */}
          <AdBanner slot="top" />

          <div className="tool-header">
            <span className="tool-icon">{icon}</span>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>

          {/* Dropzone */}
          <div
            {...getRootProps()}
            className={`dropzone ${isDragActive ? 'active' : ''} ${files.length ? 'has-files' : ''}`}
          >
            <input {...getInputProps()} />
            {files.length ? (
              <div className="file-list">
                {files.map(f => (
                  <div key={f.name} className="file-item">
                    <span>📄</span>
                    <span>{f.name}</span>
                    <span className="file-size">({(f.size / 1024 / 1024).toFixed(2)} MB)</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="dropzone-placeholder">
                <div className="dropzone-icon">☁️</div>
                <p>Drop your file here, or <strong>click to browse</strong></p>
                <p className="dropzone-hint">Max 50MB · {Object.values(acceptedFiles).flat().join(', ')}</p>
              </div>
            )}
          </div>

          {/* Tool-specific options */}
          {options && <div className="tool-options">{options}</div>}

          {/* In-content ad */}
          <AdBanner slot="mid" />

          <button
            className="process-btn"
            onClick={handleProcess}
            disabled={loading || !files.length}
          >
            {loading ? <span className="spinner" /> : null}
            {loading ? 'Processing...' : `${processLabel} ${icon}`}
          </button>

          {/* Result */}
          {result && (
            <div className="result-box">
              <div className="result-header">
                <h3>Result</h3>
                <button
                  className="copy-btn"
                  onClick={() => { navigator.clipboard.writeText(result); toast.success('Copied!'); }}
                >
                  Copy
                </button>
              </div>
              <pre className="result-text">{result}</pre>
            </div>
          )}

          {/* Bottom ad */}
          <AdBanner slot="bottom" />

          {/* FAQ for SEO */}
          <div className="tool-faq">
            <h2>About {title}</h2>
            <p>This free online tool lets you {description.toLowerCase()} No registration required. Your files are processed securely and deleted automatically after processing.</p>
          </div>
        </main>

        {/* Sidebar with ads */}
        <aside className="tool-sidebar">
          <AdSidebar />
        </aside>
      </div>
    </>
  );
}
