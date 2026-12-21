'use client';

import ResourceList from '../_components/ResourceList';

export default function AdminServicesPage() {
  return (
    <ResourceList
      title="Services"
      apiBase="/api/knowledge-graph/services"
      newHref="/admin/knowledge-graph/services/new"
      newLabel="Add Service"
      rowHref={(record) => `/admin/knowledge-graph/services/${record.id}`}
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'shortDescription', label: 'Summary' },
        { key: 'basePrice', label: 'Base price', render: (r) => (r.basePrice === null || r.basePrice === undefined ? '—' : `$${Number(r.basePrice).toFixed(2)} ${String(r.priceUnit ?? '')}`.trim()) },
        { key: 'isActive', label: 'Active', render: (r) => (r.isActive ? 'Yes' : 'No') },
      ]}
    />
  );
}
