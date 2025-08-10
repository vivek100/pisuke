'use client'

import type { ReactNode } from 'react'
import { useTabState } from './use-tab-state'
import { cn } from '@/lib/utils'

interface Props {
  className?: string
  children: ReactNode
  tabId: string
}

export function TabContent({ children, tabId, className }: Props) {
  const [activeTabId] = useTabState()
  return (
    <div
      className={cn(
        'min-h-0 h-full',
        activeTabId === tabId ? 'flex' : 'hidden',
        className
      )}
    >
      {children}
    </div>
  )
}
