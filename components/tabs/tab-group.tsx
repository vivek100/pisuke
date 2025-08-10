'use client'

import type { ReactNode } from 'react'
import { useTabState } from './use-tab-state'
import { cn } from '@/lib/utils'

interface Props {
  className?: string
  children: ReactNode
  tabId: string
}

export function TabGroup({ children, tabId, className }: Props) {
  const [activeTabId] = useTabState()
  return (
    <div className={cn('flex flex-col min-h-0 w-full lg:w-1/2', className)}>
      <div className="flex items-end space-x-1 px-1">
        {/* tab labels are rendered elsewhere using TabItem list */}
      </div>
      <div className="flex-1 min-h-0 w-full">
        {children}
      </div>
    </div>
  )
}
