import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-14 border-b border-slate-200 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6">
        <Link href="/" className="text-base font-semibold text-slate-800 no-underline">
          ✦ Synapce
        </Link>

        <nav className="flex items-center gap-5 text-sm text-slate-600">
          <Link href="/" className="hover:text-slate-900 no-underline">Accueil</Link>
          <Link href="/selection" className="hover:text-slate-900 no-underline">Patients</Link>
        </nav>
      </div>
    </header>
  );
}
