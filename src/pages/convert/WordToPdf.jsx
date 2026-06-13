import React from 'react';
import ToolPage from '../../components/tools/ToolPage';
import toast from 'react-hot-toast';
import api from '../../utils/api';

export default function WordToPdf() {

  const handleProcess = async (files) => {
    try {
      if (!files || files.length === 0) {
        toast.error('Please select a Word file');
        return {};
      }

      const formData = new FormData();
      formData.append('file', files[0]);

      toast.loading('Converting...', {
        id: 'word-to-pdf'
      });

      const response = await api.post(
        '/pdf/word-to-pdf',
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
        { type: 'application/pdf' }
      );

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'converted.pdf';

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success(
        'PDF downloaded successfully!',
        { id: 'word-to-pdf' }
      );

      return {};

    } catch (error) {
      console.error(error);

      toast.error(
        error?.response?.data?.error ||
        'Conversion failed',
        { id: 'word-to-pdf' }
      );

      return {};
    }
  };

  return (
    <ToolPage
      title="Word to PDF Converter Online Free"
      description="Convert Word documents (.doc, .docx) to PDF online for free. Preserves formatting and layout. No signup needed."
      keywords="word to pdf, convert docx to pdf, doc to pdf online free"
      canonical="/convert/word-to-pdf"
      acceptedFiles={{
        'application/msword': ['.doc'],
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
      }}
      onProcess={handleProcess}
      processLabel="Convert to PDF"
      icon="📄"
    />
  );
}