import React from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function PdfTextExtractor() {
  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    const { data } = await api.post('/ai/extract-text', formData);
    return { result: data.text };
  };

  return (
    <ToolPage
      title="Extract Text from PDF Online Free"
      description="Extract all text content from a PDF file. Copy, search, or reuse the text. Free PDF text extractor — no signup required."
      keywords="extract text from pdf, pdf text extractor online, copy text from pdf, pdf to text"
      canonical="/ai/pdf-text-extractor"
      onProcess={handleProcess}
      processLabel="Extract Text"
      icon="📜"
      resultType="text"
    />
  );
}
