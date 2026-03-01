"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PATIENTS } from "@/data/patients";

type RuntimeState = "pending" | "running" | "done";

export default function OrchestrationPage() {
  const params = useParams<{ patientId: string }>();
  const patient = useMemo(() => PATIENTS.find((p) => p.id === params.patientId), [params.patientId]);
  const [states, setStates] = useState<RuntimeState[]>(["pending", "pending", "pending", "pending"]);
  const [showAgentFocus, setShowAgentFocus] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(0);

  useEffect(() => {
    if (!patient || patient.agents.length === 0) return;

    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    schedule(() => setStates(["running", "pending", "pending", "pending"]), 800);
    schedule(() => setStates(["done", "running", "pending", "pending"]), 2500);
    schedule(() => setStates(["done", "done", "running", "pending"]), 4000);
    schedule(() => setStates(["done", "done", "done", "running"]), 5200);
    schedule(() => setStates(["done", "done", "done", "done"]), 6000);
    schedule(() => setShowAgentFocus(true), 6500);

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [patient]);

  if (!patient) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="mx-auto max-w-5xl px-6 py-12">
          <p className="text-sm text-gray-600">Patient introuvable.</p>
        </main>
        <Footer />
      </div>
    );
  }

  const agents = patient.agents;
  const current = agents[selectedAgent];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-2xl font-bold text-gray-900">Orchestration · Patient {patient.id}</h1>
        <p className="mt-2 text-sm text-gray-600">{patient.contexte}</p>

        {agents.length > 0 && (
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {agents.map((agent, index) => (
              <article
                key={agent.key}
                className={`rounded-xl border p-4 transition-all ${
                  states[index] === "pending"
                    ? "border-gray-200 bg-gray-50"
                    : states[index] === "running"
                    ? "border-blue-300 bg-white"
                    : "border-green-300 bg-white"
                }`}
              >
                <p className="text-sm font-semibold text-gray-800">{agent.icon} {agent.name}</p>
                <p className="mt-2 text-sm text-gray-600">
                  {states[index] === "pending" ? "En attente" : states[index] === "running" ? "Analyse..." : "Terminé"}
                </p>
                <p className="mt-2 text-xs text-gray-500">{agent.resume}</p>
              </article>
            ))}
          </div>
        )}

        {showAgentFocus && agents.length > 0 && (
          <section className="mt-10 rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[1.5px] text-gray-400">Explorer un sous-agent</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {agents.map((agent, idx) => (
                <button
                  type="button"
                  key={agent.key}
                  onClick={() => setSelectedAgent(idx)}
                  className={`rounded-lg border p-3 text-left text-sm ${
                    idx === selectedAgent ? "border-blue-300 bg-blue-50" : "border-gray-200 bg-white"
                  }`}
                >
                  {agent.icon} {agent.name}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-lg bg-gray-50 p-4">
              <p className="text-sm font-semibold text-gray-800">{current.icon} {current.name}</p>
              <p className="mt-1 text-sm text-gray-600">{current.resume}</p>
              <div className="mt-3 space-y-3">
                {current.reportSections.map((section) => (
                  <div key={section.title} className="rounded-md bg-white p-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{section.title}</p>
                    <p className="mt-1 text-sm text-gray-700">{section.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <div className="mt-8">
          <Link href="/selection" className="text-sm text-blue-600 no-underline hover:text-blue-700">← Retour patients</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
