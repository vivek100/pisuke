"use client"

import { cn } from "@/lib/utils"

export function LandingHeader() {
  return (
    <header className={cn("sticky top-0 z-40 backdrop-blur-sm")}>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </header>
  )
}
