'use client';

import ResourceEditor from '../../_components/ResourceEditor';

export default function NewFaqPage() {
  return (
    <ResourceEditor
      title="Add FAQ"
      apiBase="/api/knowledge-graph/faqs"
      listHref="/admin/knowledge-graph/faqs"
      listLabel="FAQs"
      fields={[
        { name: 'question', label: 'Question', type: 'text', required: true },
        { name: 'answer', label: 'Answer', type: 'textarea', required: true },
        { name: 'shortAnswer', label: 'Short answer', type: 'text' },
        { name: 'category', label: 'Category', type: 'text', placeholder: 'GENERAL' },
        { name: 'keywords', label: 'Keywords', type: 'list' },
        { name: 'sortOrder', label: 'Sort order', type: 'number' },
      ]}
    />
  );
}
