"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { TypeBlink } from "./type-blink"

export function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 pt-16 md:pt-20 pr-4 pb-2">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300">
          <span className="inline-flex items-center">
            <span className="mr-1 inline-block size-1.5 rounded-full bg-emerald-400" />
            Live
          </span>
          <span className="opacity-70">Private beta open</span>
        </div>

        <h1 className="bg-gradient-to-br from-white via-white to-neutral-400 bg-clip-text text-5xl font-semibold leading-tight text-transparent md:text-6xl">
          Create apps with built-in AI features
        </h1>

        <p className="mt-4 text-lg text-neutral-300">
          <TypeBlink text="Cursor for anything" />
        </p>

        

        
      </div>
    </section>
  )
}
