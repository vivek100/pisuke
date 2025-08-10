"use client"

import * as React from "react"
import { Paperclip, ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"

type Props = {
  className?: string
  modelName?: string
}

export function ChatInput({ className, modelName = "gpt-5" }: Props) {
  const [value, setValue] = React.useState("")
  const [images, setImages] = React.useState<{ file: File; url: string }[]>([])
  const inputRef = React.useRef<HTMLInputElement | null>(null)
  const router = useRouter()

  React.useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<string>
      setValue(custom.detail)
    }
    window.addEventListener("pisuketag:use-prompt", handler as EventListener)
    return () => window.removeEventListener("pisuketag:use-prompt", handler as EventListener)
  }, [])

  React.useEffect(() => {
    return () => {
      images.forEach((i) => URL.revokeObjectURL(i.url))
    }
  }, [images])

  function openFilePicker() {
    inputRef.current?.click()
  }

  function onFilesSelected(files?: FileList | null) {
    if (!files || files.length === 0) return
    const next = Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, 4 - images.length)
      .map((file) => ({ file, url: URL.createObjectURL(file) }))
    setImages((prev) => [...prev, ...next])
  }

  function removeImage(url: string) {
    setImages((prev) => prev.filter((i) => i.url !== url))
    URL.revokeObjectURL(url)
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!value.trim() && images.length === 0) return

    // Redirect to workspace with initial prompt as URL param
    const params = new URLSearchParams()
    if (value.trim()) {
      params.set('prompt', value.trim())
    }
    
    // Clean up images
    setImages((prev) => {
      prev.forEach((i) => URL.revokeObjectURL(i.url))
      return []
    })
    
    // Navigate to workspace
    router.push(`/workspace?${params.toString()}`)
  }

  return (
    <div className={cn(className)}>
      <form
        onSubmit={onSubmit}
        className={cn(
          "relative w-full rounded-2xl border border-white/10 bg-neutral-900/70 p-2 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]",
          "backdrop-blur-md",
        )}
      >
        {/* Attachments preview */}
        {images.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-2">
            {images.map((img) => (
              <div
                key={img.url}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-black/30"
              >
                {/* Using img preview; alt is the file name for accessibility */}
                <img
                  src={img.url || "/placeholder.svg"}
                  alt={img.file.name || "attached image"}
                  className="h-16 w-16 object-cover"
                />
                <button
                  type="button"
                  className="absolute right-1 top-1 rounded-full bg-black/60 px-1.5 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100"
                  onClick={() => removeImage(img.url)}
                  aria-label="Remove image"
                  title="Remove"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openFilePicker}
            className="inline-flex size-9 items-center justify-center rounded-xl text-neutral-300 hover:bg-white/5 hover:text-white"
            aria-label="Add image"
            title="Add image"
          >
            <Paperclip className="size-4" />
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => onFilesSelected(e.target.files)}
            className="hidden"
          />

          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Describe the app to build…"
            className={cn(
              "flex-1 rounded-xl bg-transparent px-1.5 py-3 text-base text-white placeholder:text-neutral-500",
              "focus:outline-none",
            )}
            aria-label="Chat prompt"
          />

          {/* Model tag like in the reference image, updated to gpt-5 */}
          <span className="hidden whitespace-nowrap text-sm text-neutral-400 sm:block">{modelName}</span>

          <button
            type="submit"
            className="inline-flex size-9 items-center justify-center rounded-xl bg-white text-black hover:bg-neutral-200"
            aria-label="Send"
            title="Send"
          >
            <ArrowUp className="size-4" />
          </button>
        </div>
      </form>

      <p className="mt-2 text-center text-xs text-neutral-500">
        Attach screenshots, wireframes, or data sources — Pisuketag will scaffold, wire tools, and generate UI.
      </p>
    </div>
  )
}
