'use client';

import { useParams } from 'next/navigation';
import ResourceEditor from '../../_components/ResourceEditor';

export default function EditServicePage() {
  const params = useParams<{ id: string }>();
  return (
    <ResourceEditor
      title="Edit Service"
      id={params.id}
      apiBase="/api/knowledge-graph/services"
      listHref="/admin/knowledge-graph/services"
      listLabel="Services"
      fields={[
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'shortDescription', label: 'Short description', type: 'text' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'basePrice', label: 'Base price', type: 'number' },
        { name: 'priceUnit', label: 'Price unit', type: 'text' },
        { name: 'avgDuration', label: 'Average duration (minutes)', type: 'number' },
        { name: 'features', label: 'Features', type: 'list' },
        { name: 'sortOrder', label: 'Sort order', type: 'number' },
      ]}
    />
  );
}
