import React, { useState } from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function ExtractPagesPdf() {
  const [pages, setPages] = useState('1,3,5');

  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('pages', JSON.stringify(pages.split(',').map(p => parseInt(p.trim())).filter(Boolean)));
    const response = await api.post('/pdf/extract-pages', formData, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a'); link.href = url; link.download = 'extracted.pdf'; link.click();
    window.URL.revokeObjectURL(url);
    return { downloaded: true };
  };

  const options = (
    <div className="options-row">
      <label>Pages to extract</label>
      <input type="text" value={pages} onChange={e => setPages(e.target.value)} placeholder="1,3,5" style={{ minWidth: 200 }} />
      <span style={{ fontSize: 12, color: '#64748b' }}>Comma-separated page numbers</span>
    </div>
  );

  return (
    <ToolPage
      title="Extract PDF Pages Online Free"
      description="Extract specific pages from a PDF file into a new document. Select any pages by number. Free, no signup needed."
      keywords="extract pdf pages, pdf page extractor, get pages from pdf online free"
      canonical="/organize/extract-pages"
      onProcess={handleProcess}
      options={options}
      processLabel="Extract Pages"
      icon="📑"
    />
  );
}
