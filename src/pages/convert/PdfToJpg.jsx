import React from 'react';
import ToolPage from '../../components/tools/ToolPage';
import toast from 'react-hot-toast';
import api from '../../utils/api';

export default function PdfToJpg() {

  const handleProcess = async (files) => {
    try {
      if (!files || files.length === 0) {
        toast.error('Please select a PDF file');
        return {};
      }

      const formData = new FormData();
      formData.append('file', files[0]);

      toast.loading('Converting PDF to JPG...', {
        id: 'pdf-to-jpg'
      });

      const response = await api.post(
        '/pdf/pdf-to-jpg',
        formData,
        {
          responseType: 'blob',
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      const blob = new Blob(
        [response.data],
        { type: 'application/zip' }
      );

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'pdf-images.zip';

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success(
        'Images downloaded successfully!',
        { id: 'pdf-to-jpg' }
      );

      return {};

    } catch (error) {
      console.error(error);

      toast.error(
        error?.response?.data?.error ||
        'PDF to JPG conversion failed',
        { id: 'pdf-to-jpg' }
      );

      return {};
    }
  };

  return (
    <ToolPage
      title="PDF to JPG Converter Online Free"
      description="Convert PDF pages to high-quality JPG images. Free online PDF to image converter — no signup required."
      keywords="pdf to jpg, convert pdf to image, pdf to jpeg online free"
      canonical="/convert/pdf-to-jpg"
      acceptedFiles={{
        'application/pdf': ['.pdf']
      }}
      onProcess={handleProcess}
      processLabel="Convert to JPG"
      icon="🖼️"
    />
  );
}