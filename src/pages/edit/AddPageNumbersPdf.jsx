import React, { useState } from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function AddPageNumbersPdf() {
  const [position, setPosition] = useState('bottom-center');
  const [startFrom, setStartFrom] = useState('1');

  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('position', position);
    formData.append('startFrom', startFrom);
    const response = await api.post('/pdf/add-page-numbers', formData, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a'); link.href = url; link.download = 'numbered.pdf'; link.click();
    window.URL.revokeObjectURL(url);
    return { downloaded: true };
  };

  const options = (
    <div className="options-row">
      <label>Position</label>
      <select value={position} onChange={e => setPosition(e.target.value)}>
        <option value="bottom-center">Bottom Center</option>
        <option value="bottom-right">Bottom Right</option>
        <option value="bottom-left">Bottom Left</option>
        <option value="top-center">Top Center</option>
      </select>
      <label>Start from</label>
      <input type="number" value={startFrom} onChange={e => setStartFrom(e.target.value)} min="1" style={{ width: 80 }} />
    </div>
  );

  return (
    <ToolPage
      title="Add Page Numbers to PDF Online Free"
      description="Automatically add page numbers to every page of your PDF. Choose position and starting number. Free, no signup."
      keywords="add page numbers to pdf, pdf page numbers, number pdf pages online free"
      canonical="/edit/add-page-numbers"
      onProcess={handleProcess}
      options={options}
      processLabel="Add Page Numbers"
      icon="#️⃣"
    />
  );
}
