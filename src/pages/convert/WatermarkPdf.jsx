import React, { useState } from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function WatermarkPdf() {
  const [text, setText] = useState('CONFIDENTIAL');
  const [opacity, setOpacity] = useState('0.25');

  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('text', text);
    formData.append('opacity', opacity);
    const response = await api.post('/pdf/watermark', formData, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a'); link.href = url; link.download = 'watermarked.pdf'; link.click();
    window.URL.revokeObjectURL(url);
    return { downloaded: true };
  };

  const options = (
    <div className="options-row">
      <label>Watermark Text</label>
      <input type="text" value={text} onChange={e => setText(e.target.value)} placeholder="CONFIDENTIAL" />
      <label>Opacity</label>
      <select value={opacity} onChange={e => setOpacity(e.target.value)}>
        <option value="0.1">Light (10%)</option>
        <option value="0.25">Medium (25%)</option>
        <option value="0.4">Strong (40%)</option>
      </select>
    </div>
  );

  return (
    <ToolPage
      title="Add Watermark to PDF Online Free"
      description="Add a custom text watermark to every page of your PDF. Adjust opacity and style. Free, no signup needed."
      keywords="add watermark to pdf, pdf watermark online free, watermark pdf"
      canonical="/convert/watermark-pdf"
      onProcess={handleProcess}
      options={options}
      processLabel="Add Watermark"
      icon="💧"
    />
  );
}
