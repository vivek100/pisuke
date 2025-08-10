"use client"

import { ChatInput } from "./chat-input"
import { cn } from "@/lib/utils"

const prompts = [
  "Create an AI‑first CRM",
  "Generate an AI dashboard app",
  "Build a personal finance agent",
  "Prototype an AI helpdesk with MCP tools",
  "Make a sales ops agent that updates the UI",
]

export function ChatSection() {
  return (
    <section id="chat" className="relative mx-auto w-full max-w-6xl px-4 pt-10 pb-20 pt-0">
      <div className="mx-auto max-w-3xl">
        

        <ChatInput modelName="gpt-5" className="mt-6 mb-10" />

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {prompts.map((p) => (
            <button
              key={p}
              type="button"
              data-prompt={p}
              className={cn(
                "rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-neutral-300",
                "hover:bg-white/10 hover:text-white",
              )}
              onClick={() => {
                const event = new CustomEvent("pisuketag:use-prompt", { detail: p })
                window.dispatchEvent(event)
              }}
            >
              {p}
            </button>
          ))}
        </div>

        
      </div>
    </section>
  )
}
