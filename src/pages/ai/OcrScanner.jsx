import React from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function OcrScanner() {
  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    const { data } = await api.post('/ai/ocr', formData);
    return { result: data.text };
  };

  return (
    <ToolPage
      title="OCR Scanner Online Free — Image to Text Converter"
      description="Extract text from images, scanned PDFs, and photos using OCR. Supports JPG, PNG, and more. Free online OCR tool — no signup."
      keywords="ocr scanner online free, image to text, extract text from image, ocr converter, scan image to text"
      canonical="/ai/ocr-scanner"
      acceptedFiles={{ 'image/jpeg': ['.jpg','.jpeg'], 'image/png': ['.png'], 'image/webp': ['.webp'], 'image/tiff': ['.tiff'] }}
      onProcess={handleProcess}
      processLabel="Scan with OCR"
      icon="🔍"
      resultType="text"
    />
  );
}
