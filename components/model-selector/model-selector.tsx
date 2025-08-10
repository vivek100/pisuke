'use client'

import { Loader2Icon } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
} from '@/components/ui/select'
import { memo } from 'react'
import { useAvailableModels } from './use-available-models'

interface Props {
  modelId: string
  onModelChange: (modelId: string) => void
}

export const ModelSelector = memo(function ModelSelector({
  modelId,
  onModelChange,
}: Props) {
  const { models, isLoading, error } = useAvailableModels()
  return (
    <Select
      value={modelId}
      onValueChange={onModelChange}
      disabled={isLoading || !!error || !models?.length}
    >
      <SelectTrigger className="w-[200px] rounded-xl border border-white/10 bg-neutral-900/70 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset] data-[placeholder]:text-neutral-400">
        {isLoading ? (
          <div className="flex items-center gap-2">
            <Loader2Icon className="h-4 w-4 animate-spin" />
            <span>Loading</span>
          </div>
        ) : error ? (
          <span className="text-red-500">Error</span>
        ) : !models?.length ? (
          <span>No models</span>
        ) : (
          <SelectValue placeholder="Select a model" />
        )}
      </SelectTrigger>

      <SelectContent className="bg-neutral-900 text-white border border-white/10">
        <SelectGroup>
          <SelectLabel className="text-neutral-400">Models</SelectLabel>
          {models
            ?.sort((a, b) => a.label.localeCompare(b.label))
            .map((model) => (
              <SelectItem
                key={model.id}
                value={model.id}
                className="text-neutral-200 focus:bg-white/10 focus:text-white"
              >
                {model.label}
              </SelectItem>
            )) || []}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
})
