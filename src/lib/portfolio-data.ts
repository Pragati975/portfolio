export const LINKS = {
  github: "https://github.com/Pragati975",
  linkedin: "https://www.linkedin.com/in/pragati-rani-gouda-8515aa326",
  email: "mailto:pragatigouda44@gmail.com",
};

/**
 * PMEC EventVerse — fill these in as you get them. Empty values are hidden on the site.
 * Only add numbers that are true (users, events, installs).
 */
export const EVENTVERSE = {
  repo: "https://github.com/Pragati975/pmec-eventverse-android.git",
  liveSite: "https://pmec-eventverse.netlify.app", 
  apk: "", // e.g. GitHub Release asset URL, or Play Store / internal-testing link
  demoVideo: "", // e.g. YouTube / Drive link to a 60s walkthrough
  impact: "", // e.g. "Tested with 3 live campus events"
  // Put images in /public/eventverse/ and list them here:
  // { src: "/eventverse/student-home.png", alt: "Student home with upcoming events" }
  screenshots: [] as { src: string; alt: string }[],
};

export type Category = "ANDROID" | "WEB" | "AI / ML" | "HACKATHON" | "EXPERIMENTS";

export type LabProject = {
  name: string;
  description: string;
  tech: string[];
  year: string;
  categories: Category[];
  link?: string;
};

export const LAB_PROJECTS: LabProject[] = [
  {
    name: "SplitNest",
    description:
      "Shared expense splitting concept — groups, balances and settle-ups without spreadsheet chaos.",
    tech: ["Kotlin", "Room", "Android"],
    year: "2025",
    categories: ["ANDROID", "EXPERIMENTS"],
  },
  {
    name: "Face-Based Attendance System",
    description: "Attendance capture using face recognition instead of manual roll calls.",
    tech: ["Python", "OpenCV", "ML"],
    year: "2025",
    categories: ["AI / ML", "EXPERIMENTS"],
  },
  {
    name: "Unit Converter",
    description:
      "Small, fast Android utility — an early build for learning layouts, state and clean UI.",
    tech: ["Java", "Android SDK"],
    year: "2024",
    categories: ["ANDROID", "EXPERIMENTS"],
  },
  {
    name: "Library Management System",
    description: "CRUD-driven library records system built around DBMS and OOP fundamentals.",
    tech: ["Java", "DBMS", "SQL"],
    year: "2024",
    categories: ["EXPERIMENTS"],
  },
  {
    name: "PMEC Event Management Portal",
    description: "Web portal for organising campus events, registrations and schedules.",
    tech: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    categories: ["WEB", "EXPERIMENTS"],
  },
];

export const FEATURED_CATEGORIES: Record<string, Category[]> = {
  RAKSHAK: ["AI / ML", "HACKATHON"],
  TASKFLOW: ["ANDROID"],
  EVENTVERSE: ["ANDROID"],
};

export const SKILLS: { group: string; items: { name: string; used: string[] }[] }[] = [
  {
    group: "LANGUAGES",
    items: [
      { name: "Java", used: ["Unit Converter", "Library Management System"] },
      { name: "Kotlin", used: ["TaskFlow", "PMEC EventVerse", "SplitNest"] },
      { name: "C / C++", used: ["DSA practice"] },
      { name: "JavaScript", used: ["PMEC Event Management Portal"] },
      { name: "TypeScript", used: ["This portfolio"] },
      { name: "Python", used: ["Face-Based Attendance System"] },
    ],
  },
  {
    group: "ANDROID",
    items: [
      { name: "Jetpack Compose", used: ["TaskFlow", "PMEC EventVerse"] },
      { name: "Android SDK", used: ["TaskFlow", "PMEC EventVerse", "Unit Converter"] },
      { name: "Room", used: ["TaskFlow", "SplitNest"] },
      { name: "Firebase", used: ["TaskFlow", "PMEC EventVerse"] },
      { name: "Hilt", used: ["TaskFlow"] },
      { name: "Coroutines", used: ["TaskFlow"] },
      { name: "Flow", used: ["TaskFlow"] },
    ],
  },
  {
    group: "WEB",
    items: [
      { name: "HTML", used: ["PMEC Event Management Portal"] },
      { name: "CSS", used: ["PMEC Event Management Portal"] },
      { name: "JavaScript", used: ["PMEC Event Management Portal"] },
      { name: "React", used: ["This portfolio"] },
      { name: "Next.js", used: ["Learning / side builds"] },
      { name: "Tailwind CSS", used: ["This portfolio"] },
    ],
  },
  {
    group: "TOOLS",
    items: [
      { name: "Git", used: ["Every project"] },
      { name: "GitHub", used: ["Every project"] },
      { name: "Android Studio", used: ["TaskFlow", "PMEC EventVerse"] },
      { name: "VS Code", used: ["Web + Python work"] },
      { name: "Firebase", used: ["TaskFlow", "PMEC EventVerse"] },
      { name: "Supabase", used: ["Exploring"] },
      { name: "Cloudinary", used: ["Exploring"] },
    ],
  },
  {
    group: "FUNDAMENTALS",
    items: [
      { name: "DSA", used: ["40+ LeetCode problems"] },
      { name: "OOP", used: ["Java projects"] },
      { name: "DBMS", used: ["Library Management System"] },
      { name: "Software Engineering", used: ["RAKSHAK", "TaskFlow"] },
    ],
  },
];

export const TIMELINE = [
  {
    year: "2024",
    title: "Started B.Tech Computer Science Engineering",
    note: "First lines of Java, first broken builds.",
  },
  {
    year: "2025",
    title: "Android Development + DSA + Projects",
    note: "Kotlin, Jetpack Compose, Room — and a lot of debugging.",
  },
  { year: "2025", title: "SIH Internal Hackathon", note: "3rd Place" },
  { year: "2025", title: "Smart India Hackathon", note: "Grand Finale — RAKSHAK (SIH25135)" },
  {
    year: "2026",
    title: "Building larger applications",
    note: "Exploring AI + Android + modern web.",
  },
  { year: "NEXT", title: "Build something bigger.", note: "" },
];
