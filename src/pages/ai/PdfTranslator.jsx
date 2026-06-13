import React, { useState } from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function PdfTranslator() {
  const [language, setLanguage] = useState('Spanish');
  const LANGS = ['Spanish','French','German','Italian','Portuguese','Chinese (Simplified)','Japanese','Korean','Arabic','Hindi','Telugu','Russian','Dutch','Polish','Turkish','Vietnamese'];

  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('language', language);
    const { data } = await api.post('/ai/translate', formData);
    return { result: data.translation };
  };

  const options = (
    <div className="options-row">
      <label>Translate to</label>
      <select value={language} onChange={e => setLanguage(e.target.value)}>
        {LANGS.map(l => <option key={l} value={l}>{l}</option>)}
      </select>
    </div>
  );

  return (
    <ToolPage
      title="Translate PDF Online Free — AI PDF Translator"
      description="Translate any PDF into 50+ languages instantly using AI. Free online PDF translator powered by GPT-4o. No signup needed."
      keywords="translate pdf, pdf translator online free, ai pdf translation, translate document online"
      canonical="/ai/pdf-translator"
      onProcess={handleProcess}
      options={options}
      processLabel="Translate with AI"
      icon="🌐"
      resultType="text"
    />
  );
}
