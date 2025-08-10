import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeatureCards } from "@/components/feature-cards"
import { ChatSection } from "@/components/chat-section"

export default function Page() {
  return (
    <div className="relative min-h-svh bg-black text-white">
      {/* Background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background:radial-gradient(60rem_40rem_at_50%_-10%,rgba(168,85,247,0.20),transparent_60%),radial-gradient(40rem_30rem_at_0%_10%,rgba(236,72,153,0.20),transparent_60%),radial-gradient(30rem_30rem_at_100%_0%,rgba(34,197,94,0.20),transparent_50%)]"
      />
      <Header />
      <main className="relative">
        <Hero />
        <ChatSection />
        <footer className="mx-auto w-full max-w-6xl px-4 py-12 text-sm text-neutral-400">
          <div className="border-t border-white/10 pt-6">
            <p className="opacity-80 text-center">
              © {new Date().getFullYear()} Pisuke — Create apps with built-in AI features.
            </p>
          </div>
        </footer>
      </main>
    </div>
  )
}
