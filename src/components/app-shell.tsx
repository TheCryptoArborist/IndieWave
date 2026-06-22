import Link from "next/link";
import type { ReactNode } from "react";
import { Disc3, LayoutDashboard, ListMusic, ShieldCheck, WalletCards } from "lucide-react";
import { DynamicWalletPanel } from "./dynamic-wallet";

const navItems = [
  { href: "/artist", label: "Artist", icon: LayoutDashboard },
  { href: "/dj", label: "DJ", icon: Disc3 },
  { href: "/marketplace", label: "Marketplace", icon: ListMusic },
  { href: "/wallet", label: "Wallet", icon: WalletCards },
  { href: "/admin", label: "Admin", icon: ShieldCheck }
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-graphite-950 text-slate-100">
      <div className="fixed inset-0 -z-10 bg-radial-vibe" />
      <div className="mx-auto flex min-h-screen w-full max-w-7xl gap-6 px-4 py-4 lg:px-6">
        <aside className="hidden w-72 shrink-0 flex-col gap-5 rounded-lg border border-white/10 bg-graphite-900/80 p-5 backdrop-blur-xl lg:flex">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-vibe-blue to-vibe-purple text-black shadow-glow">
              <Disc3 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-vibe-cyan">IndieWave</p>
              <p className="text-lg font-semibold text-white">VibeLink</p>
            </div>
          </Link>
          <nav className="mt-3 grid gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <item.icon className="h-4 w-4 text-vibe-cyan" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto">
            <DynamicWalletPanel />
          </div>
        </aside>
        <main className="min-w-0 flex-1">
          <div className="mb-4 flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-graphite-900/80 px-4 py-3 backdrop-blur-xl lg:hidden">
            <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-white">
              <Disc3 className="h-5 w-5 text-vibe-cyan" />
              VibeLink
            </Link>
            <Link href="/marketplace" className="rounded-full bg-vibe-blue px-4 py-2 text-xs font-semibold text-black">
              Demo
            </Link>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
