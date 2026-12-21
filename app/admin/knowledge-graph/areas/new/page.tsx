'use client';

import ResourceEditor from '../../_components/ResourceEditor';

export default function NewServiceAreaPage() {
  return (
    <ResourceEditor
      title="Add Service Area"
      apiBase="/api/knowledge-graph/service-areas"
      listHref="/admin/knowledge-graph/areas"
      listLabel="Service Areas"
      fields={[
        { name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'Nashville, TN' },
        { name: 'city', label: 'City', type: 'text', required: true },
        { name: 'state', label: 'State', type: 'text', placeholder: 'IN' },
        { name: 'zipCodes', label: 'ZIP codes', type: 'list' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'priority', label: 'Priority', type: 'number' },
      ]}
    />
  );
}
