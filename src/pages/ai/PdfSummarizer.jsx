// pages/ai/PdfSummarizer.jsx
import React, { useState } from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function PdfSummarizer() {
  const [style, setStyle] = useState('concise');

  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('style', style);

    const { data } = await api.post('/ai/summarize', formData);
    return { result: data.summary };
  };

  const options = (
    <div className="options-row">
      <label>Summary Style</label>
      <select value={style} onChange={e => setStyle(e.target.value)}>
        <option value="concise">Concise (bullet points)</option>
        <option value="detailed">Detailed</option>
        <option value="executive">Executive Summary</option>
        <option value="bullets">Top 10 Key Points</option>
      </select>
    </div>
  );

  return (
    <ToolPage
      title="AI PDF Summarizer Online Free"
      description="Instantly summarize any PDF document using AI. Get concise bullet points, detailed summaries, or executive summaries from your PDF files in seconds."
      keywords="pdf summarizer, summarize pdf online, ai pdf summary, pdf to summary, automatic pdf summarizer"
      canonical="/ai/pdf-summarizer"
      onProcess={handleProcess}
      options={options}
      processLabel="Summarize with AI"
      icon="🤖"
      resultType="text"
    />
  );
}
