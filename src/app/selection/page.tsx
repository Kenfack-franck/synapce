import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PatientCard } from "@/components/PatientCard";
import { PATIENTS } from "@/data/patients";

export default function SelectionPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <section className="mx-auto max-w-2xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-gray-400">Préparation RCP</p>
          <h1 className="text-2xl font-bold text-gray-900">Sélectionnez un patient</h1>
          <p className="mt-2 text-sm text-gray-600">Choisissez un dossier patient pour lancer l&apos;analyse.</p>

          <div className="mt-6 grid gap-4">
            {PATIENTS.map((patient) => (
              <PatientCard key={patient.id} patient={patient} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
