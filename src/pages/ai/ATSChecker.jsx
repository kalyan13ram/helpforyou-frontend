import React, { useState } from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function ATSChecker() {
  const [jobDesc, setJobDesc] = useState('');

  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('jobDescription', jobDesc);
    const { data } = await api.post('/ai/resume-analyze', formData);
    return { result: data.analysis };
  };

  const options = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <label style={{ fontSize: 14, fontWeight: 500 }}>Job Description (optional — paste for a targeted score)</label>
      <textarea
        rows={4}
        value={jobDesc}
        onChange={e => setJobDesc(e.target.value)}
        placeholder="Paste the job description here for a more accurate ATS score..."
        style={{ border: '1px solid #e2e8f0', borderRadius: 6, padding: '8px 12px', fontSize: 14, resize: 'vertical' }}
      />
    </div>
  );

  return (
    <ToolPage
      title="Free ATS Resume Checker — Score Your Resume Online"
      description="Check your resume against ATS systems and get a score out of 100. Find missing keywords and improvement tips. Free, no signup."
      keywords="ats resume checker, ats score, resume ats check, free ats checker, resume keyword scanner"
      canonical="/ai/ats-checker"
      acceptedFiles={{ 'application/pdf': ['.pdf'], 'application/msword': ['.doc'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] }}
      onProcess={handleProcess}
      options={options}
      processLabel="Check ATS Score"
      icon="✅"
      resultType="text"
    />
  );
}
