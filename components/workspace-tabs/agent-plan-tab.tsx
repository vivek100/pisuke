import React from 'react'

type Tool = { name: string; description?: string }
type SubAgent = { name: string; systemPrompt: string; chain?: string[] }

const MAIN_AGENT = {
  name: 'CRM Assistant',
  systemPrompt:
    'You are a CRM assistant that can manage leads, opportunities, contacts, and emails. Always reflect changes in the UI by switching tabs and focusing the relevant component.',
}

const TOOLS: { normal: Tool[]; subAgents: SubAgent[] } = {
  normal: [
    { name: 'get_leads', description: 'Fetch and display lead table' },
    { name: 'create_lead', description: 'Create a new lead with required fields' },
    { name: 'update_lead_status', description: 'Update lead status to open/won/lost' },
    { name: 'get_opportunities', description: 'List pipeline opportunities' },
    { name: 'update_opportunity_stage', description: 'Move opportunity to a new stage' },
    { name: 'get_contacts', description: 'Fetch contacts data' },
    { name: 'send_email_to_lead', description: 'Compose and send an email to a lead' },
    { name: 'analyze_lead_emails', description: 'Analyze emails timeline and summarize' },
    { name: 'switch_tab', description: 'Switch active tab' },
    { name: 'highlight_tab', description: 'Pulse/highlight a tab' },
    { name: 'focus_component', description: 'Scroll and pulse a component' },
  ],
  subAgents: [
    {
      name: 'Email Analyst',
      systemPrompt: 'Analyze lead emails and produce sentiment and summary.',
      chain: ['get_leads', 'get_contacts', 'analyze_lead_emails'],
    },
    {
      name: 'Pipeline Manager',
      systemPrompt: 'Keep the pipeline updated and suggest next stages.',
      chain: ['get_opportunities', 'update_opportunity_stage'],
    },
  ],
}

export function AgentPlanTab() {
  return (
    <div className="w-full h-full overflow-auto p-3 space-y-3 text-neutral-200">
      <h3 className="text-sm font-mono uppercase tracking-wide text-neutral-300">Agent plan</h3>

      <div className="rounded-lg border border-white/10 bg-neutral-900/60 p-3">
        <div className="text-sm font-semibold">{MAIN_AGENT.name}</div>
        <div className="mt-2 text-xs text-neutral-300 whitespace-pre-wrap">
          {MAIN_AGENT.systemPrompt}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="rounded-lg border border-white/10 bg-neutral-900/60 p-3">
          <div className="text-sm font-semibold mb-2">Tools</div>
          <ul className="space-y-1 text-xs">
            {TOOLS.normal.map((t) => (
              <li key={t.name} className="flex items-start">
                <span className="font-mono text-neutral-100 mr-2">{t.name}</span>
                <span className="text-neutral-400">{t.description}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-white/10 bg-neutral-900/60 p-3">
          <div className="text-sm font-semibold mb-2">Sub agents</div>
          <ul className="space-y-2 text-xs">
            {TOOLS.subAgents.map((a) => (
              <li key={a.name} className="space-y-1">
                <div className="font-mono text-neutral-100">{a.name}</div>
                <div className="text-neutral-300">{a.systemPrompt}</div>
                {a.chain && a.chain.length > 0 && (
                  <div className="text-neutral-400">
                    Chain: {a.chain.join(' → ')}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}


