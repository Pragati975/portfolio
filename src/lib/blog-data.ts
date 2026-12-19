export type BlogPost = {
  slug: string;
  label: string;
  title: string;
  excerpt: string;
  readTime: string;
  tags: string[];
  paragraphs: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "taskflow-building-an-android-system",
    label: "ANDROID / TASKFLOW",
    title: "What building TaskFlow taught me about state",
    excerpt:
      "A learning note on Kotlin, Jetpack Compose, MVI, Room, Hilt, DataStore, Coroutines and Flow.",
    readTime: "5 MIN READ",
    tags: ["KOTLIN", "JETPACK COMPOSE", "MVI"],
    paragraphs: [
      "TaskFlow started as a productivity app and became a practical way to understand how an Android application should manage changing state. The project includes task groups, subtasks, reminders, repeats, search and themes.",
      "The architecture I worked with uses MVI, Hilt, Room, DataStore, Coroutines and Flow. Thinking in one direction — intent in, state out, UI rendered from state — made the interface easier to reason about while I was still learning.",
      "The useful lesson was not that one pattern solves everything. It was that naming the data flow makes debugging less mysterious: I can ask where the state changed, which layer owns it, and whether the screen is rendering the current value.",
    ],
  },
  {
    slug: "eventverse-learning-real-time-android",
    label: "ANDROID / EVENTVERSE",
    title: "Learning Android through a real-time event build",
    excerpt:
      "Notes from building PMEC EventVerse with Kotlin, Firebase Authentication, Firestore and Cloud Messaging.",
    readTime: "4 MIN READ",
    tags: ["KOTLIN", "FIREBASE", "ANDROID"],
    paragraphs: [
      "PMEC EventVerse gave me a different Android problem from a local-first task app: the application had to coordinate event discovery, registrations and schedules around shared services.",
      "Working with Firebase Authentication, Cloud Firestore and Firebase Cloud Messaging made lifecycle behaviour impossible to ignore. Authentication state, live data and notifications all need clear ownership and careful cleanup.",
      "The build also reinforced a simple habit: make the repository boundary explicit. When a screen depends on a stream, the stream should have a clear lifecycle and the UI should not need to know how the remote data is retrieved.",
    ],
  },
  {
    slug: "learning-by-building",
    label: "LEARNING JOURNEY",
    title: "Build, break, debug, learn, repeat",
    excerpt:
      "How small Android builds, DSA practice and team projects became my way of learning software engineering.",
    readTime: "3 MIN READ",
    tags: ["DSA", "SOFTWARE ENGINEERING", "PROCESS"],
    paragraphs: [
      "I learn mostly by building: make a small version, find the part I do not understand, debug it, and then return to the fundamentals. That loop is more useful to me than trying to memorise a complete stack before writing anything.",
      "My current path combines Kotlin and Android development with DSA, object-oriented programming, DBMS and software engineering fundamentals. Each project gives those concepts a place to become concrete.",
      "RAKSHAK also showed me that engineering is collaborative. Clear module boundaries and a precise explanation of my Android contribution mattered as much as the interface itself when our team took the project to the Smart India Hackathon 2025 Grand Finale.",
    ],
  },
];

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}