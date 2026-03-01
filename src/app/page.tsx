import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <section className="py-16 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[1.5px] text-gray-400">Tumor Board Assistant</p>
          <h1 className="mt-4 text-4xl font-bold text-gray-900">Synapce</h1>
          <p className="mx-auto mt-3 max-w-3xl text-xl font-semibold text-gray-800">
            Préparation intelligente des Réunions de Concertation Pluridisciplinaire
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm text-gray-600">
            Orchestration multi-agents IA pour analyser chaque organe puis synthétiser les corrélations inter-organes.
          </p>
          <Link
            href="/selection"
            className="mt-8 inline-flex rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white no-underline transition-colors hover:bg-blue-700"
          >
            Voir une analyse →
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
