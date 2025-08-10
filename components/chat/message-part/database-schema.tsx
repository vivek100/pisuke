import type { DataPart } from '@/ai/messages/data-parts'
import { ToolHeader } from '../tool-header'
import { ToolMessage } from '../tool-message'
import { MessageSpinner } from '../message-spinner'

export function DatabaseSchema(props: {
  className?: string
  message: DataPart['database-schema']
}) {
  const { status, entities, roles } = props.message
  return (
    <ToolMessage className={"bg-white text-black border-neutral-200 " + (props.className ?? '')}>
      <ToolHeader>
        <span>Database schema & RBAC</span>
      </ToolHeader>
      <div className="pl-2 space-y-1">
        {entities.map((e) => (
          <div key={e.name} className="whitespace-pre-wrap">
            • {e.name}
            {e.description ? ` — ${e.description}` : ''}
          </div>
        ))}
        {roles.length > 0 && (
          <div className="pt-1">
            <div className="font-medium">Roles</div>
            <div className="pl-2 space-y-0.5">
              {roles.map((r) => (
                <div key={r}>- {r}</div>
              ))}
            </div>
          </div>
        )}
        {status !== 'done' && <MessageSpinner />}
      </div>
    </ToolMessage>
  )
}


