// 📁 FILE PATH: helpforyou/frontend/src/pages/blog/BlogAdmin.jsx
// NEW FILE — ఇది blog/admin route లో open అవుతుంది

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import api from "../../utils/api";

const CATEGORIES = ["PDF Tips", "Career", "AI Tools", "Convert"];

const empty = {
  title: "", slug: "", category: "PDF Tips",
  excerpt: "", content: "",
  date: new Date().toISOString().split("T")[0],
};

export default function BlogAdmin() {
  const [form,    setForm]    = useState(empty);
  const [loading, setLoading] = useState(false);
  const [msg,     setMsg]     = useState(null); // { type: "success"|"error", text }
  const navigate = useNavigate();

  // Title type చేస్తే slug auto-generate అవుతుంది
  const handleTitle = (e) => {
    const title = e.target.value;
    const slug  = title.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
    setForm((f) => ({ ...f, title, slug }));
  };

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.title || !form.slug || !form.excerpt || !form.content) {
      setMsg({ type: "error", text: "⚠️ అన్ని fields fill చేయండి!" });
      return;
    }
    setLoading(true);
    setMsg(null);
    try {
      await api.post("/blog", form);
      setMsg({ type: "success", text: `✅ "${form.title}" MongoDB లో save అయింది!` });
      setForm(empty);
      // 2 seconds తర్వాత blog page కి వెళ్ళు
      setTimeout(() => navigate("/blog"), 2000);
    } catch (err) {
      setMsg({ type: "error", text: err.response?.data?.error || "❌ Save కాలేదు. మళ్ళీ try చేయండి." });
    } finally {
      setLoading(false);
    }
  };

  // Styles
  const input = {
    width: "100%", padding: "10px 14px", border: "1px solid #e2e8f0",
    borderRadius: 8, fontSize: 14, fontFamily: "inherit",
    boxSizing: "border-box", outline: "none", background: "#fff",
  };
  const label = {
    display: "block", fontSize: 13, fontWeight: 600,
    color: "#374151", marginBottom: 6,
  };

  return (
    <>
      <Helmet><title>Blog Admin | HelpForYou</title></Helmet>

      <div style={{ maxWidth: 780, margin: "40px auto", padding: "0 20px 80px" }}>

        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 4 }}>✍️ New Blog Post</h1>
          <p style={{ color: "#64748b", fontSize: 14 }}>
            ఇక్కడ post create చేయండి — directly MongoDB లో save అవుతుంది.
          </p>
        </div>

        {/* Alert */}
        {msg && (
          <div style={{
            padding: "12px 16px", borderRadius: 8, marginBottom: 24, fontSize: 14,
            background: msg.type === "success" ? "#f0fdf4" : "#fef2f2",
            color:      msg.type === "success" ? "#166534" : "#991b1b",
            border:     `1px solid ${msg.type === "success" ? "#bbf7d0" : "#fecaca"}`,
          }}>
            {msg.text}
            {msg.type === "success" && <span style={{ marginLeft: 8, color: "#64748b" }}>Blog page కి వెళ్తున్నాం...</span>}
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Title */}
          <div>
            <label style={label}>Title <span style={{ color: "#ef4444" }}>*</span></label>
            <input style={input} name="title" value={form.title}
              onChange={handleTitle} placeholder="How to Compress a PDF Without Losing Quality" />
          </div>

          {/* Slug */}
          <div>
            <label style={label}>
              Slug <span style={{ color: "#ef4444" }}>*</span>
              <span style={{ fontWeight: 400, color: "#94a3b8", marginLeft: 8 }}>(auto-generated from title)</span>
            </label>
            <input style={{ ...input, background: "#f8fafc", color: "#64748b" }}
              name="slug" value={form.slug} onChange={handleChange}
              placeholder="how-to-compress-pdf" />
          </div>

          {/* Category + Date */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={label}>Category <span style={{ color: "#ef4444" }}>*</span></label>
              <select style={input} name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={label}>Date</label>
              <input style={input} type="date" name="date" value={form.date} onChange={handleChange} />
            </div>
          </div>

          {/* Excerpt */}
          <div>
            <label style={label}>
              Excerpt <span style={{ color: "#ef4444" }}>*</span>
              <span style={{ fontWeight: 400, color: "#94a3b8", marginLeft: 8 }}>(blog card లో కనిపించే short summary)</span>
            </label>
            <textarea style={{ ...input, minHeight: 80, resize: "vertical" }}
              name="excerpt" value={form.excerpt} onChange={handleChange}
              placeholder="1-2 sentence summary of your blog post..." />
          </div>

          {/* Content */}
          <div>
            <label style={label}>
              Content <span style={{ color: "#ef4444" }}>*</span>
              <span style={{ fontWeight: 400, color: "#94a3b8", marginLeft: 8 }}>
                (## H2, ### H3, **bold**, - list items)
              </span>
            </label>
            <textarea
              style={{ ...input, minHeight: 320, resize: "vertical", fontFamily: "monospace", fontSize: 13, lineHeight: 1.6 }}
              name="content" value={form.content} onChange={handleChange}
              placeholder={`## Introduction\n\nYour content here...\n\n## Section Two\n\nMore content...\n\n- Point one\n- Point two\n- Point three`}
            />
          </div>

          {/* Preview + Submit buttons */}
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <button onClick={handleSubmit} disabled={loading} style={{
              padding: "12px 28px", background: loading ? "#93c5fd" : "#2563eb",
              color: "#fff", border: "none", borderRadius: 8, fontSize: 15,
              fontWeight: 600, cursor: loading ? "not-allowed" : "pointer",
            }}>
              {loading ? "⏳ Saving..." : "💾 MongoDB లో Save చేయి"}
            </button>

            <button onClick={() => navigate("/blog")} style={{
              padding: "12px 20px", background: "transparent",
              color: "#64748b", border: "1px solid #e2e8f0",
              borderRadius: 8, fontSize: 14, cursor: "pointer",
            }}>
              Cancel
            </button>
          </div>

        </div>
      </div>
    </>
  );
}