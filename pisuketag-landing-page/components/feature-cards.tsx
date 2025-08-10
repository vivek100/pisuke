import { Card, CardContent } from "@/components/ui/card"
import { Workflow, Sparkles, Braces, LayoutDashboard } from "lucide-react"

const items = [
  {
    icon: Sparkles,
    title: "User‑aware agents",
    desc: "Agents that understand the logged‑in user context and respond with precision.",
  },
  {
    icon: Workflow,
    title: "Actions & MCP",
    desc: "Trigger powerful multi‑step automations and tool calls with MCP.",
  },
  {
    icon: Braces,
    title: "Generative UI",
    desc: "From intent to interface — generate components and flows on demand.",
  },
  {
    icon: LayoutDashboard,
    title: "Frontend control",
    desc: "Manipulate the UI based on natural language queries and state.",
  },
]

export function FeatureCards() {
  return (
    <section id="features" className="mx-auto w-full max-w-6xl px-4 pb-24">
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <h2 className="bg-gradient-to-b from-white to-neutral-400/80 bg-clip-text text-3xl font-semibold text-transparent md:text-4xl">
          AI‑first apps, out of the box
        </h2>
        <p className="mt-3 text-neutral-300">
          Pisuketag scaffolds agents, tools, and UI together — so you ship AI features as fast as ideas arrive.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {items.map(({ icon: Icon, title, desc }) => (
          <Card
            key={title}
            className="border-white/10 bg-white/5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] backdrop-blur"
          >
            <CardContent className="flex items-start gap-4 p-6">
              <div className="rounded-lg bg-white/10 p-2">
                <Icon className="size-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-medium text-white">{title}</h3>
                <p className="mt-1 text-sm text-neutral-300">{desc}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
