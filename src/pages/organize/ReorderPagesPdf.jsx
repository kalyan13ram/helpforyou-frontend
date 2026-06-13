import React, { useState } from 'react';
import ToolPage from '../../components/tools/ToolPage';
import api from '../../utils/api';

export default function ReorderPagesPdf() {
  const [order, setOrder] = useState('3,1,2');

  const handleProcess = async (files) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    formData.append('order', JSON.stringify(order.split(',').map(p => parseInt(p.trim())).filter(Boolean)));
    const response = await api.post('/pdf/reorder', formData, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a'); link.href = url; link.download = 'reordered.pdf'; link.click();
    window.URL.revokeObjectURL(url);
    return { downloaded: true };
  };

  const options = (
    <div className="options-row">
      <label>New page order</label>
      <input type="text" value={order} onChange={e => setOrder(e.target.value)} placeholder="3,1,2" style={{ minWidth: 200 }} />
      <span style={{ fontSize: 12, color: '#64748b' }}>e.g. "3,1,2" moves page 3 to first</span>
    </div>
  );

  return (
    <ToolPage
      title="Reorder PDF Pages Online Free"
      description="Rearrange the pages in your PDF by specifying a new page order. Reorganize your PDF in any sequence. Free, no signup."
      keywords="reorder pdf pages, rearrange pdf pages, reorganize pdf online free"
      canonical="/organize/reorder-pages"
      onProcess={handleProcess}
      options={options}
      processLabel="Reorder Pages"
      icon="🔀"
    />
  );
}
