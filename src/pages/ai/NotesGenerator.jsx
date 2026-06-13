import React, { useState } from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function NotesGenerator() {
  const [style, setStyle] = useState('cornell');

  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('style', style);
    const { data } = await api.post('/ai/notes', formData);
    return { result: data.notes };
  };

  const options = (
    <div className="options-row">
      <label>Notes style</label>
      <select value={style} onChange={e => setStyle(e.target.value)}>
        <option value="cornell">Cornell Notes</option>
        <option value="outline">Outline Notes</option>
        <option value="mindmap">Mind Map (text)</option>
        <option value="flashcards">Flashcards (Q&A)</option>
      </select>
    </div>
  );

  return (
    <ToolPage
      title="AI Study Notes Generator from PDF — Free Online Tool"
      description="Convert any PDF into Cornell notes, outlines, mind maps, or flashcards using AI. Perfect for students. Free, no signup."
      keywords="notes generator from pdf, ai study notes, cornell notes generator, pdf to flashcards, pdf study guide"
      canonical="/ai/notes-generator"
      onProcess={handleProcess}
      options={options}
      processLabel="Generate Notes"
      icon="📚"
      resultType="text"
    />
  );
}
