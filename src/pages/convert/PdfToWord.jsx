// PdfToWord.jsx — Fully self-contained with inline styles (no Tailwind required)

import React, { useState, useRef, useCallback } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const S = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f0f4ff 0%, #fafafa 60%, #f5f0ff 100%)",
    fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
    padding: "40px 16px 60px",
    color: "#1a1a2e",
  },
  wrap: { maxWidth: 680, margin: "0 auto" },

  // Header
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    background: "#ede9fe",
    color: "#6d28d9",
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    padding: "4px 12px",
    borderRadius: 20,
    marginBottom: 16,
  },
  h1: {
    fontSize: "clamp(28px, 5vw, 42px)",
    fontWeight: 800,
    lineHeight: 1.15,
    margin: "0 0 12px",
    background: "linear-gradient(135deg, #1e1b4b, #6d28d9)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  sub: { fontSize: 16, color: "#64748b", margin: "0 0 32px", lineHeight: 1.6 },

  // Ad
  adSlot: {
    background: "#f1f5f9",
    border: "1px dashed #cbd5e1",
    borderRadius: 12,
    height: 90,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#94a3b8",
    fontSize: 12,
    marginBottom: 28,
    letterSpacing: "0.05em",
  },

  // Card
  card: {
    background: "#fff",
    borderRadius: 20,
    boxShadow: "0 4px 24px rgba(109,40,217,0.08), 0 1px 4px rgba(0,0,0,0.06)",
    border: "1px solid #ede9fe",
    padding: "36px 32px",
  },

  // Dropzone
  dropBase: {
    border: "2px dashed #c4b5fd",
    borderRadius: 16,
    padding: "48px 24px",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 0.2s ease",
    background: "#faf8ff",
  },
  dropActive: { borderColor: "#7c3aed", background: "#f5f0ff" },
  dropFilled: { borderColor: "#10b981", background: "#f0fdf8", cursor: "default" },

  icon: { fontSize: 48, marginBottom: 12, lineHeight: 1 },
  dropTitle: { fontSize: 17, fontWeight: 600, color: "#374151", margin: "0 0 6px" },
  dropSub: { fontSize: 13, color: "#9ca3af", margin: 0 },

  // File info row
  fileRow: { display: "flex", alignItems: "center", gap: 16 },
  fileIcon: { fontSize: 40, flexShrink: 0 },
  fileName: { fontWeight: 600, color: "#1e1b4b", marginBottom: 2, wordBreak: "break-all" },
  fileSize: { fontSize: 13, color: "#9ca3af" },
  removeBtn: {
    marginLeft: "auto",
    background: "none",
    border: "none",
    fontSize: 22,
    cursor: "pointer",
    color: "#9ca3af",
    lineHeight: 1,
    padding: "0 4px",
    borderRadius: 4,
    transition: "color 0.15s",
  },

  // Error
  error: {
    marginTop: 16,
    padding: "12px 16px",
    background: "#fef2f2",
    border: "1px solid #fecaca",
    borderRadius: 10,
    color: "#dc2626",
    fontSize: 14,
    display: "flex",
    gap: 8,
    alignItems: "flex-start",
  },

  // Progress
  progressWrap: { marginTop: 20 },
  progressLabel: { display: "flex", justifyContent: "space-between", fontSize: 13, color: "#6b7280", marginBottom: 6 },
  progressTrack: { width: "100%", height: 8, background: "#e5e7eb", borderRadius: 99, overflow: "hidden" },
  progressBar: {
    height: "100%",
    background: "linear-gradient(90deg, #7c3aed, #a855f7)",
    borderRadius: 99,
    transition: "width 0.3s ease",
  },

  // Success
  success: {
    marginTop: 16,
    padding: "12px 16px",
    background: "#f0fdf4",
    border: "1px solid #bbf7d0",
    borderRadius: 10,
    color: "#15803d",
    fontSize: 14,
    display: "flex",
    gap: 8,
    alignItems: "center",
  },

  // Buttons
  btnRow: { marginTop: 24, display: "flex", gap: 12 },
  btnPrimary: {
    flex: 1,
    padding: "14px 24px",
    background: "linear-gradient(135deg, #7c3aed, #9333ea)",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: "0.01em",
    transition: "opacity 0.15s, transform 0.1s",
    boxShadow: "0 4px 14px rgba(124,58,237,0.35)",
  },
  btnPrimaryDisabled: {
    background: "#e5e7eb",
    color: "#9ca3af",
    boxShadow: "none",
    cursor: "not-allowed",
  },
  btnSecondary: {
    padding: "14px 20px",
    background: "#fff",
    border: "1.5px solid #d1d5db",
    borderRadius: 12,
    fontSize: 14,
    fontWeight: 600,
    color: "#4b5563",
    cursor: "pointer",
    transition: "border-color 0.15s",
  },

  // Steps
  stepsGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginTop: 28 },
  stepCard: {
    background: "#fff",
    border: "1px solid #ede9fe",
    borderRadius: 14,
    padding: "20px 14px",
    textAlign: "center",
    boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
  },
  stepNum: {
    display: "inline-block",
    background: "#7c3aed",
    color: "#fff",
    fontSize: 11,
    fontWeight: 800,
    width: 22,
    height: 22,
    lineHeight: "22px",
    borderRadius: "50%",
    marginBottom: 10,
    textAlign: "center",
  },
  stepIcon: { fontSize: 28, display: "block", marginBottom: 8 },
  stepTitle: { fontWeight: 700, fontSize: 13, color: "#1e1b4b", marginBottom: 4 },
  stepDesc: { fontSize: 12, color: "#94a3b8", lineHeight: 1.5 },

  // FAQ
  faqSection: { marginTop: 36 },
  faqHeading: { fontSize: 20, fontWeight: 800, color: "#1e1b4b", marginBottom: 16 },
  faqItem: {
    marginBottom: 8,
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    overflow: "hidden",
  },
  faqQ: { padding: "16px 20px", fontWeight: 600, fontSize: 14, color: "#374151", cursor: "pointer" },
  faqA: { padding: "0 20px 16px", fontSize: 14, color: "#6b7280", lineHeight: 1.65, margin: 0 },
};

const faqs = [
  { q: "Does it preserve formatting?", a: "Yes — headings, bullet points, bold text, contact info, job titles, numbered lists, and page structure are all detected and recreated as proper Word styles." },
  { q: "Is my PDF stored on your servers?", a: "No. Files are deleted immediately after conversion. We never store your documents." },
  { q: "What if my PDF is scanned (image-based)?", a: "Scanned PDFs contain images, not text. Use our OCR Scanner tool first to extract text, then convert." },
  { q: "Is there a file size limit?", a: "You can convert PDFs up to 50 MB for free." },
];

export default function PdfToWord() {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState("idle");
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [openFaq, setOpenFaq] = useState(null);
  const inputRef = useRef(null);

  const handleFile = (f) => {
    if (!f) return;
    if (f.type !== "application/pdf" && !f.name.toLowerCase().endsWith(".pdf")) {
      setErrorMsg("Only PDF files are accepted.");
      setStatus("error");
      return;
    }
    if (f.size > 50 * 1024 * 1024) {
      setErrorMsg("File is too large. Maximum is 50 MB.");
      setStatus("error");
      return;
    }
    setFile(f);
    setStatus("idle");
    setErrorMsg("");
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  }, []);

  const convert = async () => {
    if (!file) return;
    setStatus("uploading");
    setProgress(0);
    setErrorMsg("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const xhr = new XMLHttpRequest();
      xhr.upload.addEventListener("progress", (e) => {
        if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 80));
      });
      const result = await new Promise((resolve, reject) => {
        xhr.open("POST", `${API_BASE}/pdf/pdf-to-word`);
        xhr.responseType = "blob";
        xhr.onload = () => {
          if (xhr.status === 200) return resolve(xhr.response);
          const reader = new FileReader();
          reader.onload = () => {
            try { reject(new Error(JSON.parse(reader.result).error || "Conversion failed")); }
            catch { reject(new Error(`Server error: ${xhr.status}`)); }
          };
          reader.readAsText(xhr.response);
        };
        xhr.onerror = () => reject(new Error("Network error. Check your connection."));
        xhr.send(formData);
      });
      setProgress(95);
      const url = URL.createObjectURL(result);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${file.name.replace(/\.pdf$/i, "")}_converted.docx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setProgress(100);
      setStatus("done");
    } catch (err) {
      setErrorMsg(err.message || "Conversion failed.");
      setStatus("error");
    }
  };

  const reset = () => {
    setFile(null);
    setStatus("idle");
    setProgress(0);
    setErrorMsg("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const isUploading = status === "uploading";
  const dropStyle = {
    ...S.dropBase,
    ...(isDragging ? S.dropActive : {}),
    ...(file ? S.dropFilled : {}),
  };

  return (
    <div style={S.page}>
      <div style={S.wrap}>
        {/* Header */}
        <div style={S.badge}>✦ Free Tool</div>
        <h1 style={S.h1}>PDF to Word Converter</h1>
        <p style={S.sub}>
          Convert any PDF into a fully editable Word document — headings, bullets, and formatting preserved. No sign-up needed.
        </p>

        {/* Ad top */}
        <div style={S.adSlot}>ADVERTISEMENT</div>

        {/* Main card */}
        <div style={S.card}>
          {/* Drop zone */}
          <div
            style={dropStyle}
            onClick={() => !file && inputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,application/pdf"
              style={{ display: "none" }}
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            {!file ? (
              <>
                <div style={S.icon}>📄</div>
                <p style={S.dropTitle}>
                  Drop your PDF here or{" "}
                  <span style={{ color: "#7c3aed", textDecoration: "underline" }}>browse files</span>
                </p>
                <p style={S.dropSub}>Supports PDF up to 50 MB</p>
              </>
            ) : (
              <div style={S.fileRow}>
                <div style={S.fileIcon}>📑</div>
                <div style={{ textAlign: "left", overflow: "hidden" }}>
                  <div style={S.fileName}>{file.name}</div>
                  <div style={S.fileSize}>{(file.size / 1024 / 1024).toFixed(2)} MB • PDF</div>
                </div>
                <button
                  style={S.removeBtn}
                  onClick={(e) => { e.stopPropagation(); reset(); }}
                  title="Remove"
                >
                  ×
                </button>
              </div>
            )}
          </div>

          {/* Error */}
          {status === "error" && (
            <div style={S.error}>
              <span>⚠️</span>
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Progress */}
          {isUploading && (
            <div style={S.progressWrap}>
              <div style={S.progressLabel}>
                <span>Converting your document…</span>
                <span style={{ color: "#7c3aed", fontWeight: 700 }}>{progress}%</span>
              </div>
              <div style={S.progressTrack}>
                <div style={{ ...S.progressBar, width: `${progress}%` }} />
              </div>
            </div>
          )}

          {/* Success */}
          {status === "done" && (
            <div style={S.success}>
              <span>✅</span>
              <span>Converted! Your download started automatically.</span>
            </div>
          )}

          {/* Buttons */}
          <div style={S.btnRow}>
            <button
              onClick={convert}
              disabled={!file || isUploading}
              style={{
                ...S.btnPrimary,
                ...(!file || isUploading ? S.btnPrimaryDisabled : {}),
              }}
            >
              {isUploading ? "Converting…" : "Convert to Word ↓"}
            </button>
            {(status === "done" || status === "error") && (
              <button onClick={reset} style={S.btnSecondary}>
                Convert Another
              </button>
            )}
          </div>
        </div>

        {/* Steps */}
        <div style={S.stepsGrid}>
          {[
            { n: "1", icon: "📤", title: "Upload PDF", desc: "Select or drag your PDF file" },
            { n: "2", icon: "⚙️", title: "Auto-Convert", desc: "Headings, bullets & layout preserved" },
            { n: "3", icon: "📥", title: "Download .docx", desc: "Fully editable Word document" },
          ].map((s) => (
            <div key={s.n} style={S.stepCard}>
              <div style={S.stepNum}>{s.n}</div>
              <span style={S.stepIcon}>{s.icon}</span>
              <div style={S.stepTitle}>{s.title}</div>
              <div style={S.stepDesc}>{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Ad bottom */}
        <div style={{ ...S.adSlot, marginTop: 28 }}>ADVERTISEMENT</div>

        {/* FAQ */}
        <div style={S.faqSection}>
          <h2 style={S.faqHeading}>Frequently Asked Questions</h2>
          {faqs.map((item, i) => (
            <div key={i} style={S.faqItem}>
              <div
                style={S.faqQ}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span style={{ marginRight: 8, color: "#7c3aed" }}>
                  {openFaq === i ? "▾" : "▸"}
                </span>
                {item.q}
              </div>
              {openFaq === i && <p style={S.faqA}>{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}