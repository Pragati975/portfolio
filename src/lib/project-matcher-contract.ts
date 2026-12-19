export const PROJECT_FACTS = [
  {
    id: "rakshak",
    title: "RAKSHAK",
    href: "/work/rakshak",
    facts: [
      { id: "android-client", text: "Android client work using Kotlin, including UI and data flow." },
      { id: "maps", text: "Maps are part of the project technology and interface." },
      { id: "situational-awareness", text: "An AI-powered situational awareness system for SIH problem statement SIH25135." },
      { id: "firebase", text: "Firebase is listed among the project technologies." },
      { id: "grand-finale", text: "Reached the Smart India Hackathon 2025 Grand Finale." },
    ],
  },
  {
    id: "taskflow",
    title: "TaskFlow",
    href: "#taskflow",
    facts: [
      { id: "task-management", text: "Task groups, subtasks, reminders, and repeat options." },
      { id: "search-themes", text: "Search and theme options." },
      { id: "mvi", text: "MVI architecture." },
      { id: "compose", text: "Kotlin and Jetpack Compose." },
      { id: "android-stack", text: "Hilt, Room, DataStore, Coroutines, Flow, and Firebase." },
    ],
  },
  {
    id: "eventverse",
    title: "PMEC EventVerse",
    href: "#eventverse",
    facts: [
      { id: "event-management", text: "A role-based campus event management app." },
      { id: "roles", text: "Student, Organizer and Admin roles." },
      { id: "firebase-stack", text: "Kotlin, Jetpack Compose, Firebase and Firestore." },
      { id: "qr", text: "QR code generation and scanning with ZXing." },
      { id: "integrations", text: "Cloudinary image storage and Gemini API integration." },
    ],
  },
] as const;

type ProjectId = (typeof PROJECT_FACTS)[number]["id"];
export type Recommendation = {
  projectId: ProjectId;
  title: (typeof PROJECT_FACTS)[number]["title"];
  href: (typeof PROJECT_FACTS)[number]["href"];
  evidence: string[];
};

export function sanitizeRecommendations(value: unknown): Recommendation[] {
  if (!value || typeof value !== "object" || !("recommendations" in value)) return [];
  const rawItems = (value as { recommendations?: unknown }).recommendations;
  if (!Array.isArray(rawItems)) return [];

  const matched: Recommendation[] = [];
  const seenProjects = new Set<string>();
  for (const item of rawItems) {
    if (!item || typeof item !== "object") continue;
    const raw = item as { projectId?: unknown; evidenceIds?: unknown };
    if (typeof raw.projectId !== "string" || seenProjects.has(raw.projectId)) continue;
    const project = PROJECT_FACTS.find((candidate) => candidate.id === raw.projectId);
    if (!project || !Array.isArray(raw.evidenceIds)) continue;

    const evidence: string[] = [];
    const seenEvidence = new Set<string>();
    for (const evidenceId of raw.evidenceIds) {
      if (typeof evidenceId !== "string" || seenEvidence.has(evidenceId)) continue;
      const fact = project.facts.find((candidate) => candidate.id === evidenceId);
      if (!fact) continue;
      seenEvidence.add(evidenceId);
      evidence.push(fact.text);
      if (evidence.length === 2) break;
    }
    if (evidence.length === 0) continue;
    seenProjects.add(project.id);
    matched.push({ projectId: project.id, title: project.title, href: project.href, evidence });
    if (matched.length === 3) break;
  }
  return matched;
}

export const PROJECT_IDS = PROJECT_FACTS.map((project) => project.id);