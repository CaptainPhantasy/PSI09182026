'use client';

import ResourceList from '../_components/ResourceList';

export default function AdminFaqsPage() {
  return (
    <ResourceList
      title="FAQs"
      apiBase="/api/knowledge-graph/faqs"
      newHref="/admin/knowledge-graph/faqs/new"
      newLabel="Add FAQ"
      columns={[
        { key: 'question', label: 'Question' },
        { key: 'category', label: 'Category' },
        { key: 'isPublished', label: 'Published', render: (r) => (r.isPublished ? 'Yes' : 'No') },
      ]}
    />
  );
}
