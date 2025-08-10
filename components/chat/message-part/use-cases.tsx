import type { DataPart } from '@/ai/messages/data-parts'
import { ToolHeader } from '../tool-header'
import { ToolMessage } from '../tool-message'
import { MessageSpinner } from '../message-spinner'

export function UseCases(props: {
  className?: string
  message: DataPart['use-cases']
}) {
  const { status, items } = props.message
  return (
    <ToolMessage className={"bg-white text-black border-neutral-200 " + (props.className ?? '')}>
      <ToolHeader>
        <span>Use cases</span>
      </ToolHeader>
      <div className="pl-2 space-y-1">
        {items.map((u) => (
          <div key={u.id ?? u.name} className="whitespace-pre-wrap">
            • {u.name}
            {u.description ? ` — ${u.description}` : ''}
          </div>
        ))}
        {status !== 'done' && <MessageSpinner />}
      </div>
    </ToolMessage>
  )
}


