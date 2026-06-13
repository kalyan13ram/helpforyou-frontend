import React, { useState } from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function SplitPdf() {
  const [ranges, setRanges] = useState('1-3,4-6');

  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('ranges', JSON.stringify(ranges.split(',').map(r => r.trim())));
    const response = await api.post('/pdf/split', formData, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a'); link.href = url; link.download = 'split.pdf'; link.click();
    window.URL.revokeObjectURL(url);
    return { downloaded: true };
  };

  const options = (
    <div className="options-row">
      <label>Page ranges</label>
      <input type="text" value={ranges} onChange={e => setRanges(e.target.value)} placeholder="1-3,4-6,7" style={{ minWidth: 200 }} />
      <span style={{ fontSize: 12, color: '#64748b' }}>e.g. 1-3,4-6 — comma separated</span>
    </div>
  );

  return (
    <ToolPage
      title="Split PDF Online Free"
      description="Split a PDF into multiple files by page range. Separate a large PDF into smaller parts. Free — no signup required."
      keywords="split pdf, separate pdf pages, pdf splitter online free, divide pdf"
      canonical="/organize/split-pdf"
      onProcess={handleProcess}
      options={options}
      processLabel="Split PDF"
      icon="✂️"
    />
  );
}
