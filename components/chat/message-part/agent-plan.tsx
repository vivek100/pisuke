import type { DataPart } from '@/ai/messages/data-parts'
import { ToolHeader } from '../tool-header'
import { ToolMessage } from '../tool-message'
import { MessageSpinner } from '../message-spinner'

export function AgentPlan(props: {
  className?: string
  message: DataPart['agent-plan']
}) {
  const { status, summary, agents } = props.message
  return (
    <ToolMessage className={"bg-white text-black border-neutral-200 " + (props.className ?? '')}>
      <ToolHeader>
        <span>Agent integration plan</span>
      </ToolHeader>
      <div className="pl-2 space-y-1">
        {summary && <div className="whitespace-pre-wrap">{summary}</div>}
        {agents.length > 0 && (
          <div className="pt-1">
            <div className="font-medium">Agents</div>
            <div className="pl-2 space-y-0.5">
              {agents.map((a) => (
                <div key={a.name} className="whitespace-pre-wrap">
                  - {a.name}
                  {a.role ? ` — ${a.role}` : ''}
                  {a.tools && a.tools.length > 0
                    ? ` [tools: ${a.tools.join(', ')}]`
                    : ''}
                </div>
              ))}
            </div>
          </div>
        )}
        {status !== 'done' && <MessageSpinner />}
      </div>
    </ToolMessage>
  )
}


