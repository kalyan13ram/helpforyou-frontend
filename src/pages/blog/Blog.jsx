// 📁 FILE PATH: helpforyou/frontend/src/pages/blog/Blog.jsx
// పాత file ని తీసివేసి ఈ file పెట్టండి
// Static POSTS array తీసివేసి backend API నుండి data fetch చేస్తుంది

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import api from '../../utils/api'; // existing api.js use చేస్తున్నాం

const categoryColors = {
  'PDF Tips': '#2563eb',
  'Career': '#059669',
  'AI Tools': '#7c3aed',
  'Convert': '#d97706',
};

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Component load అయినప్పుడు backend నుండి posts తెస్తుంది
  useEffect(() => {
    api
      .get('/blog')
      .then((res) => {
        setPosts(res.data.posts);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Blog fetch error:', err);
        setError('Posts load కాలేదు. మళ్ళీ try చేయండి.');
        setLoading(false);
      });
  }, []);

  // Loading స్థితి
  if (loading) {
    return (
      <div style={{ maxWidth: 960, margin: '80px auto', textAlign: 'center', color: '#64748b' }}>
        <p style={{ fontSize: 16 }}>Loading posts...</p>
      </div>
    );
  }

  // Error స్థితి
  if (error) {
    return (
      <div style={{ maxWidth: 960, margin: '80px auto', textAlign: 'center', color: '#ef4444' }}>
        <p style={{ fontSize: 16 }}>{error}</p>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Blog — PDF Tips &amp; AI Document Guides | HelpForYou</title>
        <meta
          name="description"
          content="Learn how to work smarter with PDFs and AI document tools. Guides on compressing PDFs, ATS resume optimization, AI summarizers, and more."
        />
        <link rel="canonical" href="https://yourdomain.com/blog" />
      </Helmet>

      <div style={{ maxWidth: 960, margin: '40px auto', padding: '0 20px 80px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 8 }}>Blog</h1>
          <p style={{ color: '#64748b', fontSize: 16 }}>PDF tips, AI guides, and productivity advice.</p>
        </div>

        {/* Posts Grid */}
        {posts.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#94a3b8' }}>ఇంకా posts లేవు.</p>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 24,
            }}
          >
            {posts.map((post) => (
              <article
                key={post.slug}
                style={{
                  background: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: 12,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                {/* Category + Date */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span
                    style={{
                      background: (categoryColors[post.category] || '#2563eb') + '18',
                      color: categoryColors[post.category] || '#2563eb',
                      fontSize: 11,
                      fontWeight: 600,
                      padding: '2px 10px',
                      borderRadius: 20,
                    }}
                  >
                    {post.category}
                  </span>
                  <span style={{ fontSize: 12, color: '#94a3b8' }}>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>

                {/* Title */}
                <h2 style={{ fontSize: 16, fontWeight: 600, color: '#0f172a', lineHeight: 1.4 }}>
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.6, flex: 1 }}>
                  {post.excerpt}
                </p>

                {/* Read more link */}
                <Link
                  to={`/blog/${post.slug}`}
                  style={{
                    color: '#2563eb',
                    fontSize: 14,
                    fontWeight: 500,
                    textDecoration: 'none',
                    marginTop: 4,
                  }}
                >
                  Read more →
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
