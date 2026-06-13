import React from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function CompressPdf() {
  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    const response = await api.post('/pdf/compress', formData, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a'); link.href = url; link.download = 'compressed.pdf'; link.click();
    window.URL.revokeObjectURL(url);
    return { downloaded: true };
  };

  return (
    <ToolPage
      title="Compress PDF Online Free"
      description="Reduce PDF file size without losing quality. Perfect for email attachments and web uploads. Free PDF compressor — no signup."
      keywords="compress pdf, reduce pdf size, pdf compressor online free, shrink pdf"
      canonical="/edit/compress-pdf"
      onProcess={handleProcess}
      processLabel="Compress PDF"
      icon="🗜️"
    />
  );
}
