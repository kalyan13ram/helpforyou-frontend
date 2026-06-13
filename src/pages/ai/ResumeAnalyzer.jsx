import React from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function ResumeAnalyzer() {
  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    const { data } = await api.post('/ai/resume-analyze', formData);
    return { result: data.analysis };
  };

  return (
    <ToolPage
      title="AI Resume Analyzer — Get Detailed Resume Feedback Free"
      description="Get AI-powered feedback on your resume. Identify strengths, weaknesses, and get actionable improvement tips. Free, no signup."
      keywords="resume analyzer, resume feedback, resume review online free, ai resume checker"
      canonical="/ai/resume-analyzer"
      acceptedFiles={{ 'application/pdf': ['.pdf'], 'application/msword': ['.doc'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] }}
      onProcess={handleProcess}
      processLabel="Analyze Resume"
      icon="👔"
      resultType="text"
    />
  );
}
