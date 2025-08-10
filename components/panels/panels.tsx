import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  className?: string
  children: ReactNode
}

export function Panel({ className, children }: Props) {
  return (
    <div
      className={cn(
        'flex flex-col relative w-full h-full rounded-xl border border-white/10 bg-neutral-900/60 backdrop-blur-md shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]',
        className
      )}
    >
      {children}
    </div>
  )
}

export function PanelHeader({ className, children }: Props) {
  return (
    <div
      className={cn(
        'text-xs flex items-center border-b border-white/10 px-2.5 py-1.5 text-neutral-300 bg-black/20',
        className
      )}
    >
      {children}
    </div>
  )
}
