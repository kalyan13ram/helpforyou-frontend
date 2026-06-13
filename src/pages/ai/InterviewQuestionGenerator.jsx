import React, { useState } from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function InterviewQuestionGenerator() {
  const [role, setRole] = useState('');

  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('role', role);
    const { data } = await api.post('/ai/interview-questions', formData);
    return { result: data.questions };
  };

  const options = (
    <div className="options-row">
      <label>Target role</label>
      <input type="text" value={role} onChange={e => setRole(e.target.value)} placeholder="e.g. Senior Software Engineer" style={{ minWidth: 260 }} />
    </div>
  );

  return (
    <ToolPage
      title="Interview Question Generator from Resume — Free AI Tool"
      description="Generate tailored interview questions from your resume. Get behavioral, technical, and situational questions. Free, no signup."
      keywords="interview question generator, generate interview questions from resume, ai interview prep free"
      canonical="/ai/interview-questions"
      acceptedFiles={{ 'application/pdf': ['.pdf'], 'application/msword': ['.doc'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] }}
      onProcess={handleProcess}
      options={options}
      processLabel="Generate Questions"
      icon="❓"
      resultType="text"
    />
  );
}
