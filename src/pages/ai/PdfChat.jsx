import React, { useState, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import AdBanner from '../../components/ads/AdBanner';
import api from '../../utils/api';
import './PdfChat.css';

export default function PdfChat() {
  const [file, setFile] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 50 * 1024 * 1024,
    onDrop: ([accepted]) => { if (accepted) { setFile(accepted); setMessages([]); toast.success('PDF loaded! Ask a question below.'); } },
    onDropRejected: () => toast.error('Please upload a valid PDF (max 50MB).'),
  });

  const sendMessage = async () => {
    if (!file) return toast.error('Please upload a PDF first.');
    if (!input.trim()) return;
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('question', input);
      formData.append('history', JSON.stringify(messages.slice(-6)));
      const { data } = await api.post('/ai/chat', formData);
      setMessages(prev => [...prev, { role: 'assistant', content: data.answer }]);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Chat with PDF Online Free - AI PDF Assistant | HelpForYou</title>
        <meta name="description" content="Chat with any PDF using AI. Ask questions about your documents and get accurate answers powered by GPT-4o. Free, no signup required." />
        <link rel="canonical" href="https://yourdomain.com/ai/pdf-chat" />
      </Helmet>
      <div className="chat-page">
        <div className="chat-header">
          <span style={{ fontSize: 36 }}>🤖</span>
          <h1>Chat with PDF</h1>
          <p>Upload a PDF and ask any question — powered by GPT-4o</p>
        </div>
        <AdBanner slot="top" />
        <div className="chat-layout">
          <div className="chat-upload-panel">
            <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''} ${file ? 'has-files' : ''}`}>
              <input {...getInputProps()} />
              {file ? (
                <div className="file-item"><span>📄</span><span>{file.name}</span><span className="file-size">({(file.size/1024/1024).toFixed(2)} MB)</span></div>
              ) : (
                <div className="dropzone-placeholder">
                  <div className="dropzone-icon">☁️</div>
                  <p>Drop PDF here or <strong>click to browse</strong></p>
                  <p className="dropzone-hint">Max 50MB</p>
                </div>
              )}
            </div>
            {file && <button className="btn-clear" onClick={() => { setFile(null); setMessages([]); }}>✕ Remove PDF</button>}
          </div>

          <div className="chat-window">
            <div className="messages">
              {messages.length === 0 && (
                <div className="chat-empty">
                  <p>💡 Upload a PDF above, then ask anything:</p>
                  <div className="chat-suggestions">
                    {['Summarize this document', 'What are the key points?', 'Who is the author?'].map(s => (
                      <button key={s} className="suggestion-btn" onClick={() => setInput(s)}>{s}</button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`message ${m.role}`}>
                  <div className="message-bubble">{m.content}</div>
                </div>
              ))}
              {loading && (
                <div className="message assistant">
                  <div className="message-bubble typing"><span /><span /><span /></div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
            <div className="chat-input-row">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                placeholder={file ? 'Ask a question about your PDF...' : 'Upload a PDF first...'}
                disabled={!file || loading}
                className="chat-input"
              />
              <button onClick={sendMessage} disabled={!file || loading || !input.trim()} className="chat-send-btn">
                {loading ? '...' : '→'}
              </button>
            </div>
          </div>
        </div>
        <AdBanner slot="bottom" />
      </div>
    </>
  );
}
