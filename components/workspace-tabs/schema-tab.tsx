import React from 'react'

type Column = { name: string; type: string; notes?: string }
type Table = { name: string; columns: Column[] }

const TABLES: Table[] = [
  {
    name: 'users',
    columns: [
      { name: 'id', type: 'uuid' },
      { name: 'name', type: 'string' },
      { name: 'email', type: 'string' },
      { name: 'role', type: 'string' },
      { name: 'created_at', type: 'datetime' },
    ],
  },
  {
    name: 'leads',
    columns: [
      { name: 'id', type: 'uuid' },
      { name: 'name', type: 'string' },
      { name: 'email', type: 'string' },
      { name: 'company', type: 'string' },
      { name: 'status', type: 'enum(open|won|lost)' },
      { name: 'source', type: 'string' },
      { name: 'notes', type: 'string' },
      { name: 'created_at', type: 'datetime' },
    ],
  },
  {
    name: 'opportunities',
    columns: [
      { name: 'id', type: 'uuid' },
      { name: 'lead_id', type: 'uuid (fk: leads.id)' },
      { name: 'title', type: 'string' },
      { name: 'value', type: 'number' },
      { name: 'stage', type: 'enum(prospecting|negotiation|closed-won|closed-lost)' },
      { name: 'close_date', type: 'date' },
    ],
  },
  {
    name: 'contacts',
    columns: [
      { name: 'id', type: 'uuid' },
      { name: 'name', type: 'string' },
      { name: 'email', type: 'string' },
      { name: 'phone', type: 'string' },
      { name: 'company', type: 'string' },
      { name: 'position', type: 'string' },
      { name: 'last_interaction', type: 'datetime' },
    ],
  },
  {
    name: 'emails',
    columns: [
      { name: 'id', type: 'uuid' },
      { name: 'lead_id', type: 'uuid (fk: leads.id)' },
      { name: 'subject', type: 'string' },
      { name: 'body', type: 'string' },
      { name: 'sentiment', type: 'string' },
      { name: 'received_at', type: 'datetime' },
    ],
  },
  {
    name: 'activity_log',
    columns: [
      { name: 'id', type: 'uuid' },
      { name: 'user_id', type: 'uuid (fk: users.id)' },
      { name: 'entity_type', type: 'string' },
      { name: 'entity_id', type: 'uuid' },
      { name: 'action', type: 'string' },
      { name: 'meta_json', type: 'json' },
      { name: 'created_at', type: 'datetime' },
    ],
  },
]

export function SchemaTab() {
  return (
    <div className="w-full h-full overflow-auto p-3 space-y-3 text-neutral-200">
      <h3 className="text-sm font-mono uppercase tracking-wide text-neutral-300">Database schema</h3>
      <div className="space-y-3">
        {TABLES.map((t) => (
          <div key={t.name} className="rounded-lg border border-white/10 bg-neutral-900/60 p-3">
            <div className="text-sm font-semibold">{t.name}</div>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="text-neutral-400">
                  <tr>
                    <th className="text-left font-medium pb-1 pr-4">Column</th>
                    <th className="text-left font-medium pb-1 pr-4">Type</th>
                    <th className="text-left font-medium pb-1">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {t.columns.map((c) => (
                    <tr key={c.name} className="border-t border-white/5">
                      <td className="py-1 pr-4">{c.name}</td>
                      <td className="py-1 pr-4 text-neutral-300">{c.type}</td>
                      <td className="py-1 text-neutral-400">{c.notes ?? ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


