import React from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function PdfComparison() {
  const handleProcess = async (files) => {
    const formData = new FormData();
    files.forEach(f => formData.append('files', f));
    const { data } = await api.post('/ai/compare', formData);
    return { result: data.comparison };
  };

  return (
    <ToolPage
      title="Compare Two PDFs Online Free — AI PDF Comparison"
      description="Compare two PDF files side by side using AI. Find similarities and differences between documents. Free, no signup required."
      keywords="compare pdf files, pdf comparison tool, diff pdf documents, compare two pdfs online"
      canonical="/ai/pdf-comparison"
      maxFiles={2}
      onProcess={handleProcess}
      processLabel="Compare PDFs"
      icon="📊"
      resultType="text"
    />
  );
}
