// ============================================================================
// Shared create/edit form for Knowledge Graph resources
// Talks to the existing /api/knowledge-graph/* routes (GET one, POST, PUT).
// ============================================================================

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export interface ResourceField {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'list';
  required?: boolean;
  placeholder?: string;
}

interface ResourceEditorProps {
  title: string;
  apiBase: string;
  /** Omit for "new"; provide to edit an existing record. */
  id?: string;
  fields: ResourceField[];
  listHref: string;
  listLabel: string;
}

type Values = Record<string, string>;

export default function ResourceEditor({ title, apiBase, id, fields, listHref, listLabel }: ResourceEditorProps) {
  const router = useRouter();
  const [values, setValues] = useState<Values>({});
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const res = await fetch(`${apiBase}/${id}`);
        const json = await res.json();
        if (!res.ok || !json.success) {
          setMessage({ kind: 'error', text: json.error || `Failed to load record (${res.status})` });
          return;
        }
        const record = json.data ?? json;
        const next: Values = {};
        for (const field of fields) {
          const raw = record[field.name];
          next[field.name] =
            field.type === 'list' ? Array.isArray(raw) ? (raw as unknown[]).join(', ') : '' :
            raw === null || raw === undefined ? '' : String(raw);
        }
        setValues(next);
      } catch (error) {
        setMessage({ kind: 'error', text: error instanceof Error ? error.message : 'Failed to load record' });
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiBase, id]);

  function body(): Record<string, unknown> {
    const out: Record<string, unknown> = {};
    for (const field of fields) {
      const raw = values[field.name] ?? '';
      if (field.type === 'list') {
        out[field.name] = raw.split(',').map((item) => item.trim()).filter(Boolean);
      } else if (field.type === 'number') {
        out[field.name] = raw === '' ? 0 : Number(raw);
      } else {
        out[field.name] = raw;
      }
    }
    return out;
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const missing = fields.filter((field) => field.required && !(values[field.name] ?? '').trim());
    if (missing.length > 0) {
      setMessage({ kind: 'error', text: `Required: ${missing.map((field) => field.label).join(', ')}` });
      return;
    }
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch(id ? `${apiBase}/${id}` : apiBase, {
        method: id ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body()),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) {
        setMessage({ kind: 'error', text: json.error || `Save failed (${res.status})` });
        return;
      }
      const saved = json.data ?? {};
      setMessage({ kind: 'success', text: json.message || (id ? 'Saved.' : 'Created.') });
      if (!id && saved.id) {
        router.replace(`${listHref}/${saved.id}`);
      }
    } catch (error) {
      setMessage({ kind: 'error', text: error instanceof Error ? error.message : 'Save failed' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            <Link href={listHref} className="text-sm text-blue-600 hover:underline">← Back to {listLabel}</Link>
          </div>
          <Link href="/admin/knowledge-graph" className="text-sm text-gray-500 hover:text-gray-700">Dashboard</Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {loading ? (
          <p className="text-gray-500">Loading…</p>
        ) : (
          <form onSubmit={onSubmit} className="bg-white rounded-xl shadow-sm border p-6 space-y-5">
            {fields.map((field) => (
              <div key={field.name}>
                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700">
                  {field.label}
                  {field.required && <span className="text-red-500"> *</span>}
                </label>
                {field.type === 'textarea' ? (
                  <textarea
                    id={field.name}
                    rows={4}
                    placeholder={field.placeholder}
                    value={values[field.name] ?? ''}
                    onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
                    className="mt-1 w-full rounded-md border-gray-300 border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <input
                    id={field.name}
                    type={field.type === 'number' ? 'number' : 'text'}
                    placeholder={field.placeholder ?? (field.type === 'list' ? 'Comma-separated values' : undefined)}
                    value={values[field.name] ?? ''}
                    onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
                    className="mt-1 w-full rounded-md border-gray-300 border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                )}
              </div>
            ))}

            {message && (
              <p role={message.kind === 'error' ? 'alert' : 'status'} className={`text-sm ${message.kind === 'error' ? 'text-red-600' : 'text-green-700'}`}>
                {message.text}
              </p>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? 'Saving…' : id ? 'Save changes' : 'Create'}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
