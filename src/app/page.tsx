import Link from "next/link";
import { ArrowRight, Disc3, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { LandingPreview } from "@/components/landing-preview";
import { Waveform } from "@/components/waveform";
import { campaigns, djs } from "@/lib/demo-data";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-graphite-950 text-white">
      <div className="fixed inset-0 -z-10 bg-radial-vibe" />
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-vibe-blue to-vibe-purple text-black shadow-glow">
            <Disc3 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-vibe-cyan">IndieWave Technologies</p>
            <p className="text-lg font-semibold text-white">VibeLink</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          <Link href="/marketplace">Marketplace</Link>
          <Link href="/artist">Artist</Link>
          <Link href="/dj">DJ</Link>
          <Link href="/admin">Admin</Link>
        </nav>
        <Link href="/wallet" className="rounded-full border border-vibe-blue/40 px-4 py-2 text-sm font-semibold text-vibe-cyan">
          Connect Wallet
        </Link>
      </header>

      <section className="mx-auto grid min-h-[calc(100vh-92px)] w-full max-w-7xl items-center gap-12 px-5 pb-16 pt-8 lg:grid-cols-[0.94fr_1.06fr]">
        <div>
          <Waveform className="mb-8 max-w-xs" />
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-normal text-white sm:text-6xl lg:text-7xl">
            The digital currency and promotion network for independent music.
          </h1>
          <div className="mt-7 grid gap-3 text-base leading-7 text-slate-300">
            <p>Artists fund campaigns. DJs verify promotion. Payments move instantly.</p>
            <p>Proof of Spin™ brings accountability to independent music promotion.</p>
            <p>Built for artists, DJs, radio hosts, clubs, promoters, and tastemakers.</p>
            <p className="font-medium text-vibe-cyan">Powered by Sui.</p>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/onboarding/artist" className="inline-flex items-center justify-center gap-2 rounded-full bg-vibe-blue px-6 py-3 text-sm font-semibold text-black shadow-glow">
              Join as Artist <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/onboarding/dj" className="inline-flex items-center justify-center rounded-full border border-vibe-purple/60 px-6 py-3 text-sm font-semibold text-white">
              Join as DJ
            </Link>
            <Link href="/marketplace" className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200">
              View Demo
            </Link>
          </div>
          <div className="mt-10 grid gap-4 text-sm text-slate-300 sm:grid-cols-3">
            <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-vibe-cyan" /> {campaigns.length} demo campaigns</div>
            <div className="flex items-center gap-2"><Disc3 className="h-4 w-4 text-vibe-purple" /> {djs.length} DJ profiles</div>
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-300" /> Testnet-first</div>
          </div>
        </div>
        <LandingPreview />
      </section>

      <section className="border-t border-white/10 bg-black/20 px-5 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            ["Campaign escrow", "Sui objects hold funded campaign state and VIBE coin balances until approval, refund, dispute, or payout."],
            ["Proof of Spin™", "MVP proof stores off-chain metadata references on-chain without uploading audio files to Sui."],
            ["Reputation layer", "DJ completion, disputes, verification, and ratings are scaffolded for future scoring logic."]
          ].map(([title, copy]) => (
            <div key={title} className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
              <Zap className="h-5 w-5 text-vibe-cyan" />
              <h2 className="mt-5 text-xl font-semibold text-white">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">{copy}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
