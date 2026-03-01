export type AgentReport = {
  key: "poumons" | "foie" | "ganglions" | "os";
  icon: string;
  name: string;
  resume: string;
  reportSections: { title: string; content: string }[];
};

export type Patient = {
  id: string;
  age: number;
  sexe: "Homme" | "Femme";
  diagnostic: string;
  traitement: string;
  contexte: string;
  agents: AgentReport[];
};

export const PATIENTS: Patient[] = [
  {
    id: "063F6BB9",
    age: 51,
    sexe: "Homme",
    diagnostic: "CBNPC",
    traitement: "Pembrolizumab — 3ème cycle",
    contexte: "Progression multi-sites avec apparition de métastases hépatiques.",
    agents: [
      {
        key: "poumons",
        icon: "🫁",
        name: "Agent Thorax",
        resume: "Progression pulmonaire, RECIST PD.",
        reportSections: [
          { title: "INDICATION", content: "Réévaluation sous immunothérapie." },
          { title: "RÉSULTATS", content: "F1 en progression +28.6%." },
          { title: "CONCLUSION", content: "Classification PD selon RECIST 1.1." }
        ]
      },
      {
        key: "foie",
        icon: "🫀",
        name: "Agent Hépatique",
        resume: "Deux nouvelles lésions suspectes hépatiques.",
        reportSections: [
          { title: "INDICATION", content: "Recherche de localisation secondaire." },
          { title: "RÉSULTATS", content: "Lésions segment VII et IV détectées." },
          { title: "CONCLUSION", content: "Progression par nouvelles lésions." }
        ]
      },
      {
        key: "ganglions",
        icon: "🔵",
        name: "Agent Ganglionnaire",
        resume: "Adénopathie sous-carénaire en progression.",
        reportSections: [
          { title: "INDICATION", content: "Évaluation ganglionnaire sous traitement." },
          { title: "RÉSULTATS", content: "Petit axe de 8 à 14 mm." },
          { title: "CONCLUSION", content: "Progression ganglionnaire médiastinale." }
        ]
      },
      {
        key: "os",
        icon: "🦴",
        name: "Agent Osseux",
        resume: "Pas de lésion osseuse suspecte.",
        reportSections: [
          { title: "INDICATION", content: "Recherche de métastases osseuses." },
          { title: "RÉSULTATS", content: "Pas d'anomalie osseuse suspecte." },
          { title: "CONCLUSION", content: "Bilan osseux normal." }
        ]
      }
    ]
  },
  {
    id: "A1B2C3D4",
    age: 68,
    sexe: "Femme",
    diagnostic: "CBNPC",
    traitement: "Carboplatine-Pemetrexed",
    contexte: "Réponse partielle sous chimiothérapie.",
    agents: []
  },
  {
    id: "E5F6G7H8",
    age: 73,
    sexe: "Homme",
    diagnostic: "Adénocarcinome pulmonaire stade IIIB",
    traitement: "Radiochimiothérapie",
    contexte: "Maladie stable avec surveillance de F2.",
    agents: []
  }
];
