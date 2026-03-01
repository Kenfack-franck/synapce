"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

type HeaderProps = {
  rightLabel?: string;
  backLabel?: string;
  backTo?: string;
  patientId?: string;
};

export function Header({ rightLabel, backLabel, backTo, patientId }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();

  const scrollToArchitecture = () => {
    if (pathname === "/") {
      const section = document.getElementById("architecture");
      section?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    router.push("/#architecture");
  };

  return (
    <header className="sticky top-0 z-50 h-14 border-b border-slate-200 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6 md:px-8">
        <div className="flex items-center gap-4">
          {backLabel && (
            <button
              type="button"
              onClick={() => (backTo ? router.push(backTo) : router.back())}
              className="text-sm text-slate-500 transition-colors hover:text-slate-800"
            >
              ← {backLabel}
            </button>
          )}

          <Link href="/" className="inline-flex items-center gap-2 no-underline">
            <span className="text-blue-600">✦</span>
            <span className="text-base font-semibold text-slate-800">Synapse</span>
          </Link>
        </div>

        <div className="flex items-center gap-5">
          <Link
            href="/"
            className={`text-sm no-underline transition-colors ${
              pathname === "/" ? "text-slate-800" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Accueil
          </Link>

          <Link
            href="/selection"
            className={`text-sm no-underline transition-colors ${
              pathname === "/selection" ? "text-slate-800" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Patients
          </Link>

          {patientId && (
            <Link
              href={`/orchestration/${patientId}`}
              className={`text-sm no-underline transition-colors ${
                pathname.startsWith("/orchestration/")
                  ? "text-slate-800"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Simulation
            </Link>
          )}

          <button
            type="button"
            onClick={scrollToArchitecture}
            className="text-sm text-slate-500 transition-colors hover:text-blue-600"
          >
            Architecture
          </button>
          {rightLabel && <span className="text-sm text-slate-400">{rightLabel}</span>}
        </div>
      </div>
    </header>
  );
}
