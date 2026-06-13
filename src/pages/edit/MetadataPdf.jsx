import React, { useState } from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';
import toast from 'react-hot-toast';

export default function MetadataPdf() {
  const [file, setFile] = useState(null);

  const [meta, setMeta] = useState(null);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [subject, setSubject] = useState('');
  const [keywords, setKeywords] = useState('');

  const handleProcess = async (files) => {
    try {
      const selectedFile = files[0];
      setFile(selectedFile);

      const formData = new FormData();
      formData.append('file', selectedFile);

      const { data } = await api.post(
        '/pdf/metadata',
        formData
      );

      setMeta(data);

      setTitle(data.title || '');
      setAuthor(data.author || '');
      setSubject(data.subject || '');
      setKeywords(data.keywords || '');

      return {
        result: JSON.stringify(data, null, 2),
      };
    } catch (err) {
      toast.error('Failed to read metadata');
      console.error(err);
    }
  };

  const updateMetadata = async () => {
    try {
      if (!file) {
        toast.error('Upload a PDF first');
        return;
      }

      const formData = new FormData();

      formData.append('file', file);
      formData.append('title', title);
      formData.append('author', author);
      formData.append('subject', subject);
      formData.append('keywords', keywords);

      const response = await api.post(
        '/pdf/update-metadata',
        formData,
        {
          responseType: 'blob',
        }
      );

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link =
        document.createElement('a');

      link.href = url;
      link.download =
        'metadata-updated.pdf';

      document.body.appendChild(link);

      link.click();

      link.remove();

      toast.success(
        'Metadata updated successfully'
      );
    } catch (err) {
      console.error(err);
      toast.error(
        'Failed to update metadata'
      );
    }
  };

  return (
    <>
      <ToolPage
        title="View & Edit PDF Metadata Online Free"
        description="View title, author, creation date, and keywords of any PDF. Update metadata fields easily. Free, no signup required."
        keywords="pdf metadata editor, view pdf properties, edit pdf metadata online"
        canonical="/edit/metadata-pdf"
        onProcess={handleProcess}
        processLabel="View Metadata"
        icon="📝"
        resultType="text"
      />

      {meta && (
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow mt-6 mb-10">
          <h2 className="text-2xl font-bold mb-4">
            Edit Metadata
          </h2>

          <div className="space-y-4">

            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="w-full border p-3 rounded"
            />

            <input
              type="text"
              placeholder="Author"
              value={author}
              onChange={(e) =>
                setAuthor(e.target.value)
              }
              className="w-full border p-3 rounded"
            />

            <input
              type="text"
              placeholder="Subject"
              value={subject}
              onChange={(e) =>
                setSubject(e.target.value)
              }
              className="w-full border p-3 rounded"
            />

            <input
              type="text"
              placeholder="Keywords"
              value={keywords}
              onChange={(e) =>
                setKeywords(e.target.value)
              }
              className="w-full border p-3 rounded"
            />

            <button
              onClick={updateMetadata}
              className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
            >
              Update Metadata & Download PDF
            </button>

          </div>
        </div>
      )}
    </>
  );
}