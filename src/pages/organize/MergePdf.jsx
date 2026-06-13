// pages/organize/MergePdf.jsx
import React from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function MergePdf() {
  const handleProcess = async (files) => {
    const formData = new FormData();
    files.forEach(f => formData.append('files', f));

    const response = await api.post('/pdf/merge', formData, {
      responseType: 'blob',
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    // Trigger download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'merged.pdf';
    link.click();
    window.URL.revokeObjectURL(url);

    return { downloaded: true };
  };

  return (
    <ToolPage
      title="Merge PDF Files Online Free"
      description="Combine multiple PDF files into one document instantly. Free online PDF merger — no signup required. Upload up to 20 PDFs and merge them in seconds."
      keywords="merge pdf, combine pdf files, pdf merger online free, join pdf documents"
      canonical="/organize/merge-pdf"
      acceptedFiles={{ 'application/pdf': ['.pdf'] }}
      maxFiles={20}
      onProcess={handleProcess}
      processLabel="Merge PDFs"
      icon="🔗"
      resultType="download"
    />
  );
}
