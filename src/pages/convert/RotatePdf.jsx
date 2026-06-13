import React, { useState } from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function RotatePdf() {
  const [rotation, setRotation] = useState('90');

  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('rotation', rotation);
    const response = await api.post('/pdf/rotate', formData, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a'); link.href = url; link.download = 'rotated.pdf'; link.click();
    window.URL.revokeObjectURL(url);
    return { downloaded: true };
  };

  const options = (
    <div className="options-row">
      <label>Rotation</label>
      <select value={rotation} onChange={e => setRotation(e.target.value)}>
        <option value="90">90° Clockwise</option>
        <option value="180">180°</option>
        <option value="270">270° (90° Counter-clockwise)</option>
      </select>
    </div>
  );

  return (
    <ToolPage
      title="Rotate PDF Pages Online Free"
      description="Rotate all pages in your PDF by 90°, 180°, or 270°. Free online PDF rotation tool — no signup required."
      keywords="rotate pdf, rotate pdf pages, flip pdf online free"
      canonical="/convert/rotate-pdf"
      onProcess={handleProcess}
      options={options}
      processLabel="Rotate PDF"
      icon="🔄"
    />
  );
}
