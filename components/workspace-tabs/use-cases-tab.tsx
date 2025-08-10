import React from 'react'

interface UseCase {
  id: string
  name: string
  description: string
}

const MOCK_USE_CASES: UseCase[] = [
  {
    id: 'lead-capture',
    name: 'Lead capture and qualification',
    description:
      'Capture leads from forms or imports and auto-qualify them using rules and sentiment from email history.',
  },
  {
    id: 'pipeline-tracking',
    name: 'Pipeline tracking',
    description:
      'Track opportunities by stage with quick status updates and close date predictions.',
  },
  {
    id: 'email-intel',
    name: 'Email intelligence',
    description:
      'Analyze lead emails for sentiment, summarize threads, and recommend next actions.',
  },
]

export function UseCasesTab() {
  return (
    <div className="w-full h-full overflow-auto p-3 space-y-3 text-neutral-200">
      <h3 className="text-sm font-mono uppercase tracking-wide text-neutral-300">Use cases</h3>
      <ul className="space-y-2">
        {MOCK_USE_CASES.map((u) => (
          <li key={u.id} className="rounded-lg border border-white/10 bg-neutral-900/60 p-3">
            <div className="text-sm font-semibold">{u.name}</div>
            <div className="text-xs text-neutral-400">{u.description}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}


