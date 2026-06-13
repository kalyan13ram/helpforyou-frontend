// 📁 FILE PATH: helpforyou/frontend/src/pages/blog/BlogPost.jsx
// పాత file ని తీసివేసి ఈ file పెట్టండి
// Static POSTS object తీసివేసి backend API నుండి post content fetch చేస్తుంది

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import api from '../../utils/api'; // existing api.js use చేస్తున్నాం

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // slug మారినప్పుడు ఆ post data తెస్తుంది
  useEffect(() => {
    setLoading(true);
    setNotFound(false);

    api
      .get(`/blog/${slug}`)
      .then((res) => {
        setPost(res.data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response?.status === 404) {
          setNotFound(true);
        }
        setLoading(false);
      });
  }, [slug]);

  // Loading స్థితి
  if (loading) {
    return (
      <div style={{ maxWidth: 760, margin: '60px auto', padding: '0 20px', textAlign: 'center', color: '#64748b' }}>
        <p>Loading...</p>
      </div>
    );
  }

  // Post దొరకకపోతే
  if (notFound || !post) {
    return (
      <div style={{ maxWidth: 760, margin: '60px auto', padding: '0 20px', textAlign: 'center' }}>
        <h1>Post not found</h1>
        <p>
          <Link to="/blog" style={{ color: '#2563eb' }}>
            ← Back to blog
          </Link>
        </p>
      </div>
    );
  }

  // Content ని paragraphs గా split చేయి (పాత logic same గా ఉంచాం)
  const paragraphs = post.content.trim().split('\n\n');

  return (
    <>
      <Helmet>
        <title>{post.title} | HelpForYou Blog</title>
        <meta
          name="description"
          content={paragraphs[0]?.replace(/[#*]/g, '').slice(0, 160)}
        />
        <link rel="canonical" href={`https://yourdomain.com/blog/${slug}`} />
      </Helmet>

      <div className="legal-page">
        {/* Back link */}
        <Link
          to="/blog"
          style={{ color: '#64748b', fontSize: 14, textDecoration: 'none', display: 'block', marginBottom: 20 }}
        >
          ← Back to Blog
        </Link>

        {/* Category + Date */}
        <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>
          {post.category} ·{' '}
          {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>

        {/* Title */}
        <h1 style={{ marginBottom: 24 }}>{post.title}</h1>

        {/* Content render — పాత logic exactly same గా ఉంచాం */}
        <div>
          {paragraphs.map((p, i) => {
            if (p.startsWith('## ')) return <h2 key={i}>{p.slice(3)}</h2>;
            if (p.startsWith('### ')) return <h3 key={i}>{p.slice(4)}</h3>;
            if (p.startsWith('- ')) {
              const items = p.split('\n').filter((l) => l.startsWith('- '));
              return (
                <ul key={i}>
                  {items.map((item, j) => (
                    <li key={j}>{item.slice(2)}</li>
                  ))}
                </ul>
              );
            }
            if (p.startsWith('**') && p.endsWith('**')) {
              return (
                <p key={i}>
                  <strong>{p.slice(2, -2)}</strong>
                </p>
              );
            }
            return (
              <p
                key={i}
                dangerouslySetInnerHTML={{
                  __html: p
                    .replace(
                      /\[([^\]]+)\]\(([^)]+)\)/g,
                      '<a href="$2" style="color:#2563eb">$1</a>'
                    )
                    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>'),
                }}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}
