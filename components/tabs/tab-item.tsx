'use client'

import type { ReactNode } from 'react'
import { useTabState } from './use-tab-state'
import { cn } from '@/lib/utils'

interface Props {
  children: ReactNode
  tabId: string
}

export function TabItem({ children, tabId }: Props) {
  const [activeTabId, setTabId] = useTabState()
  return (
    <li
      className={cn(
        'cursor-pointer rounded-t-lg px-3 py-1.5 text-xs font-mono text-neutral-300 border border-b-0 border-transparent',
        activeTabId === tabId
          ? 'bg-neutral-900/70 border-white/10'
          : 'hover:bg-white/5 hover:text-white'
      )}
      onClick={() => setTabId(tabId)}
    >
      {children}
    </li>
  )
}
