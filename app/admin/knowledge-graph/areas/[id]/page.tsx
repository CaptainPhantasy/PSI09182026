'use client';

import { useParams } from 'next/navigation';
import ResourceEditor from '../../_components/ResourceEditor';

export default function EditServiceAreaPage() {
  const params = useParams<{ id: string }>();
  return (
    <ResourceEditor
      title="Edit Service Area"
      id={params.id}
      apiBase="/api/knowledge-graph/service-areas"
      listHref="/admin/knowledge-graph/areas"
      listLabel="Service Areas"
      fields={[
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'city', label: 'City', type: 'text', required: true },
        { name: 'state', label: 'State', type: 'text' },
        { name: 'zipCodes', label: 'ZIP codes', type: 'list' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'priority', label: 'Priority', type: 'number' },
      ]}
    />
  );
}
