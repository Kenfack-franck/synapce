import Link from "next/link";
import type { Patient } from "@/data/patients";

export function PatientCard({ patient }: { patient: Patient }) {
  return (
    <Link
      href={`/orchestration/${patient.id}`}
      className="block rounded-xl border border-gray-200 bg-white p-5 no-underline transition-all hover:border-blue-400 hover:shadow-md"
    >
      <h3 className="text-[15px] font-semibold text-gray-800">Patient {patient.id}</h3>
      <p className="mt-1 text-sm text-gray-600">{patient.age} ans · {patient.sexe}</p>
      <p className="text-sm text-gray-700">{patient.diagnostic_principal}</p>
      <p className="text-sm text-gray-700">{patient.traitement_en_cours}</p>
      <p className="mt-2 text-sm text-gray-600">{patient.contexte}</p>
    </Link>
  );
}
