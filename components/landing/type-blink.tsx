"use client"

import * as React from "react"

const appTypes = ["CRMs", "dashboards", "finance apps", "helpdesks", "sales tools", "slide builders", "anything"]

export function TypeBlink({ speed = 100 }: { speed?: number }) {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [visible, setVisible] = React.useState("")
  const [isDeleting, setIsDeleting] = React.useState(false)
  const [cursorOn, setCursorOn] = React.useState(true)

  React.useEffect(() => {
    const currentWord = appTypes[currentIndex]
    const typeSpeed = isDeleting ? speed / 2 : speed

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        if (visible.length < currentWord.length) {
          setVisible(currentWord.slice(0, visible.length + 1))
        } else {
          // Finished typing, wait then start deleting
          setTimeout(() => setIsDeleting(true), 500)
        }
      } else {
        // Deleting
        if (visible.length > 0) {
          setVisible(visible.slice(0, -1))
        } else {
          // Finished deleting, move to next word
          setIsDeleting(false)
          setCurrentIndex((prev) => (prev + 1) % appTypes.length)
        }
      }
    }, typeSpeed)

    return () => clearTimeout(timeout)
  }, [visible, isDeleting, currentIndex, speed])

  React.useEffect(() => {
    const blink = setInterval(() => setCursorOn((c) => !c), 500)
    return () => clearInterval(blink)
  }, [])

  return (
    <span className="font-mono tracking-tight text-neutral-300">
      Cursor for {visible}
      <span
        aria-hidden="true"
        className={`ml-0.5 inline-block h-5 w-0.5 align-[-2px] ${cursorOn ? "bg-neutral-400" : "bg-transparent"}`}
      />
    </span>
  )
}
