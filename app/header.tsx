import { ToggleWelcome } from '@/components/modals/welcome'
import { VercelDashed } from '@/components/icons/vercel-dashed'
import { cn } from '@/lib/utils'

interface Props {
  className?: string
}

export async function Header({ className }: Props) {
  return (
    <header className={cn('flex items-center justify-between', className)}>
      <div className="flex items-center text-neutral-300">
        <span className="hidden md:inline text-sm uppercase font-mono font-bold tracking-tight">
          Pisuke AI App Builder
        </span>
      </div>
    </header>
  )
}
