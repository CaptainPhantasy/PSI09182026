// ============================================================================
// Shared list page for Knowledge Graph resources (GET /api/knowledge-graph/*)
// ============================================================================

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export interface ResourceColumn {
  key: string;
  label: string;
  render?: (record: Record<string, unknown>) => React.ReactNode;
}

interface ResourceListProps {
  title: string;
  apiBase: string;
  columns: ResourceColumn[];
  newHref: string;
  newLabel: string;
  /** Build the edit link for a record; omit to make rows read-only. */
  rowHref?: (record: Record<string, unknown>) => string;
}

export default function ResourceList({ title, apiBase, columns, newHref, newLabel, rowHref }: ResourceListProps) {
  const [records, setRecords] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(apiBase);
        const json = await res.json();
        if (!res.ok || json.success === false) {
          setError(json.error || `Failed to load (${res.status})`);
          return;
        }
        setRecords(json.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load');
      } finally {
        setLoading(false);
      }
    })();
  }, [apiBase]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            <Link href="/admin/knowledge-graph" className="text-sm text-gray-500 hover:text-gray-700">← Knowledge Graph</Link>
          </div>
          <Link href={newHref} className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            {newLabel}
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading && <p className="text-gray-500">Loading…</p>}
        {error && <p role="alert" className="text-red-600 text-sm">{error}</p>}
        {!loading && !error && (
          <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-500">
                <tr>
                  {columns.map((column) => (
                    <th key={column.key} className="px-4 py-3 font-medium">{column.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {records.length === 0 && (
                  <tr><td colSpan={columns.length} className="px-4 py-6 text-gray-500 text-center">Nothing here yet.</td></tr>
                )}
                {records.map((record) => (
                  <tr key={String(record.id)} className="hover:bg-gray-50">
                    {columns.map((column) => (
                      <td key={column.key} className="px-4 py-3 text-gray-900">
                        {rowHref && column === columns[0] ? (
                          <Link href={rowHref(record)} className="text-blue-600 hover:underline">
                            {column.render ? column.render(record) : String(record[column.key] ?? '')}
                          </Link>
                        ) : (
                          column.render ? column.render(record) : String(record[column.key] ?? '')
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
