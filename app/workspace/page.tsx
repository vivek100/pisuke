import { Chat } from '../chat'
import { FileExplorer } from '../file-explorer'
import { Header } from '../header'
import { Logs } from '../logs'
import { Preview } from '../preview'
import { TabItem, TabContent, TabGroup } from '@/components/tabs'
import { Welcome } from '@/components/modals/welcome'
import { cookies } from 'next/headers'
import { hideBanner } from '@/app/actions'
import { UseCasesTab } from '@/components/workspace-tabs/use-cases-tab'
import { SchemaTab } from '@/components/workspace-tabs/schema-tab'
import { AgentPlanTab } from '@/components/workspace-tabs/agent-plan-tab'

export default async function WorkspacePage() {
  const store = await cookies()
  const banner = store.get('banner-hidden')?.value !== 'true'
  return (
    <div className="relative min-h-svh bg-black text-white">
      {/* Background accents to match landing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background:radial-gradient(60rem_40rem_at_50%_-10%,rgba(168,85,247,0.20),transparent_60%),radial-gradient(40rem_30rem_at_0%_10%,rgba(236,72,153,0.20),transparent_60%),radial-gradient(30rem_30rem_at_100%_0%,rgba(34,197,94,0.20),transparent_50%)]"
      />
      <main className="relative">
        <Welcome defaultOpen={banner} onDismissAction={hideBanner} />
        <div className="flex flex-col h-screen max-h-screen overflow-hidden p-2 space-x-2 space-y-2">
          <Header className="flex items-center w-full" />
          <div className="flex-1 flex w-full min-h-0 overflow-hidden lg:space-x-2">
            <TabContent
              className="h-full flex-col lg:flex w-full lg:w-1/2 min-h-0"
              tabId="chat"
            >
              <Chat className="flex-1 overflow-hidden" />
            </TabContent>
            <TabGroup tabId="preview" className="space-y-2">
              <ul className="flex flex-wrap gap-2 font-mono text-xs tracking-tight">
                <TabItem tabId="preview">/ preview</TabItem>
                <TabItem tabId="file-explorer">/ files</TabItem>
                <TabItem tabId="logs">/ logs</TabItem>
                <TabItem tabId="use-cases">/ use-cases</TabItem>
                <TabItem tabId="schema">/ db-schema</TabItem>
                <TabItem tabId="agent-plan">/ agent-plan</TabItem>
              </ul>
              <TabContent className="lg:h-2/3" tabId="preview">
                <Preview className="flex-1 overflow-hidden" />
              </TabContent>
              <TabContent className="lg:h-2/3" tabId="file-explorer">
                <FileExplorer className="flex-1 overflow-hidden" />
              </TabContent>
              <TabContent className="lg:h-2/3" tabId="logs">
                <Logs className="flex-1 overflow-hidden" />
              </TabContent>
              <TabContent className="lg:h-2/3" tabId="use-cases">
                <UseCasesTab />
              </TabContent>
              <TabContent className="lg:h-2/3" tabId="schema">
                <SchemaTab />
              </TabContent>
              <TabContent className="lg:h-2/3" tabId="agent-plan">
                <AgentPlanTab />
              </TabContent>
            </TabGroup>
          </div>
        </div>
      </main>
    </div>
  )
}
