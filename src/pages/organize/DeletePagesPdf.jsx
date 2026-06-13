import React, { useState } from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function DeletePagesPdf() {
  const [pages, setPages] = useState('2,4');

  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('pages', JSON.stringify(pages.split(',').map(p => parseInt(p.trim())).filter(Boolean)));
    const response = await api.post('/pdf/delete-pages', formData, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a'); link.href = url; link.download = 'modified.pdf'; link.click();
    window.URL.revokeObjectURL(url);
    return { downloaded: true };
  };

  const options = (
    <div className="options-row">
      <label>Pages to delete</label>
      <input type="text" value={pages} onChange={e => setPages(e.target.value)} placeholder="2,4" style={{ minWidth: 200 }} />
      <span style={{ fontSize: 12, color: '#64748b' }}>Comma-separated page numbers</span>
    </div>
  );

  return (
    <ToolPage
      title="Delete PDF Pages Online Free"
      description="Remove specific pages from a PDF file. Delete one or multiple pages by page number. Free, no signup required."
      keywords="delete pdf pages, remove pages from pdf, pdf page remover online free"
      canonical="/organize/delete-pages"
      onProcess={handleProcess}
      options={options}
      processLabel="Delete Pages"
      icon="🗑️"
    />
  );
}
