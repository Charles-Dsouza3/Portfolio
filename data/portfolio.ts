export const profile = {
  name: "Charles Dsouza",
  firstName: "Charles",
  lastName: "Dsouza",
  role: "Software Engineer, Full-Stack & Applied AI",
  tagline:
    "I build production software the way an engineer builds a structure, starting from the foundation with REST APIs, relational schemas, and interfaces, then instrumenting it with the machine-learning systems that make it think.",
  location: "Kharghar, Navi Mumbai, IN",
  discipline: "Computer Engineering",
  email: "dsouzacharles26@gmail.com",
  phone: "+91 98208 05259",
  phoneHref: "+919820805259",
  linkedin: "https://www.linkedin.com/in/charles-dsouza26/",
  github: "https://github.com/Charles-Dsouza3",
  resumeHref: "/Charles_Dsouza_Resume.pdf",
  summary:
    "Aspiring software engineer with a foundation poured in data structures and algorithms, and framing built from full-stack delivery. I work across Python, JavaScript, C++, and Java, shipping end-to-end applications with React.js, Node.js, and REST APIs, and increasingly, systems that learn: transformer models, retrieval pipelines, and computer-vision classifiers trained from first principles. B.Tech in Computer Engineering, NMIMS Navi Mumbai. Looking to build scalable, maintainable software on a team that ships.",
};

export type Experience = {
  dateLabel: string;
  role: string;
  org: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    dateLabel: "Jan – Jun 2026",
    role: "Data Analyst & Web Development Intern",
    org: "Nair Super Speciality Eye Hospital",
    bullets: [
      "Developed full-stack healthcare web applications and interactive clinical dashboards, including IPD, reception, and feedback analysis, using Node.js, Express, and PostgreSQL to streamline hospital data tracking.",
      "Built an AI-powered medical chatbot on a Retrieval-Augmented Generation (RAG) pipeline with Transformer models, and designed custom digital workflows to improve patient communication and health awareness.",
    ],
  },
  {
    dateLabel: "Jun 2024 (1 month)",
    role: "Full Stack Web Development Intern",
    org: "CodSoft",
    bullets: [
      "Built responsive, production-ready web pages using HTML5, CSS3, JavaScript, and React.js within an Agile team environment.",
      "Managed the codebase via Git/GitHub, taking end-to-end ownership of UI components from design through deployment.",
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  linkLabel: string;
  linkHref: string;
  /** Path under /public, e.g. "/images/project-03-exercise-form.gif". Leave
   *  undefined until you've actually recorded one — see README. */
  image?: string;
  /** Short highlight bullets. First item can be a label:value pair for
   *  visual stat-chip treatment (see ProjectCard). */
  highlights: { label: string; value: string }[];
  description?: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    id: "P-01",
    name: "EmpathixAI — A Full-Stack Agentic RAG Medical Assistant",
    linkLabel: "Live Demo",
    linkHref: "https://empathix-ai.vercel.app/",
    image: "/images/project-01-empathixai.jpg",
    highlights: [
      { label: "Architecture & Stack", value: "Full-stack app built with React, FastAPI, LangChain, and Firebase Auth, deployed live on Vercel and Render." },
      { label: "Agentic Triage & RAG", value: "A LangGraph workflow classifies each message as emergency, health question, or off-topic. Emergency and off-topic messages get fixed, pre-written replies in English or Hindi, so safety-critical wording is never generated. Health questions retrieve context from 116 chunks of medical reference text in ChromaDB before the LLM answers." },
      { label: "Multimodal Analysis", value: "Uploaded PDFs, Word files, and text files are extracted and run through the same triage and retrieval pipeline, while images go to a vision-capable LLM." },
      { label: "Evaluation & Testing", value: "Quality measured with a 25-question RAGAS evaluation (0.92 answer relevancy, 0.90 context recall, 0.89 context precision, 0.80 faithfulness). 20 pytest tests with mocked LLM calls cover the API and per-user data isolation." },
      { label: "Performance", value: "About 3.2s median response time on free-tier hosting." },
    ],
    tags: ["Python", "OpenAI", "FastAPI", "React", "LangGraph / LangChain", "RAG + ChromaDB", "Multimodal LLMs", "RAGAS Evaluation", "Firebase Auth"],
  },
  {
    id: "P-02",
    name: "WorldVector: An Interactive 3D Tracking Globe",
    linkLabel: "Live Demo",
    linkHref: "https://world-vector.vercel.app/",
    image: "/images/project-02-worldvector.webp",
    description:
      "Public flight trackers, ship maps, satellite catalogs, and disaster feeds each answer a piece of the same question: what's happening around this location? WorldVector brings those feeds into one searchable 3D globe, so you don't need several tabs, and shows when a feed last updated and where it has coverage so a missing marker is easier to interpret.",
    highlights: [
      { label: "Architecture", value: "The browser subscribes to the visible map area over WebSockets, while an Express backend collects provider data and stores recorded positions and events in Neon PostgreSQL." },
      { label: "Features", value: "Replay of recorded trails, projected satellite paths, route planning, and natural-language questions through Groq. Provider health indicators and fallbacks reduce the impact of a single upstream outage." },
      { label: "Results", value: "Across separate production checks, it displayed 4,084 vessels, tracked 151 aircraft across five configured ADSB.lol regions, and ingested 76 GDACS events." },
      { label: "Reliability & Testing", value: "When the primary satellite feed failed on Render, the AMSAT fallback served 95 satellites, including the ISS and Tiangong. The backend passes 35 automated tests, including tests for the satellite and GDACS fallbacks." },
    ],
    tags: ["Next.js", "React", "Typescript", "Three.js", "Leaflet", "Node.js / Express", "WebSockets", "Neon PostgreSQL", "Groq LLM", "3D Globe", "Real-time Data", "Fallback Design", "Automated Testing", "Vercel + Render"],
  },
  {
    id: "P-03",
    name: "House Lights: A Full-Stack Event Ticket Booking Platform",
    linkLabel: "Live Demo",
    linkHref: "https://house-lights-charles.onrender.com",
    // TODO: save a screenshot at /public/images/project-03-house-lights.png
    // and set image below to "/images/project-03-house-lights.png".
    image: undefined,
    description:
      "Two customers can see the same seat as available and try to reserve it at the same time. House Lights brings event discovery, showtime selection, seat picking, checkout, and booking history into one responsive React interface, and lets organizers manage their own events without being able to change another organizer's listings.",
    highlights: [
      { label: "Architecture & Stack", value: "Responsive React interface backed by a FastAPI API and PostgreSQL, deployed on Render." },
      { label: "Booking Integrity", value: "FastAPI uses database transactions to check seat availability and save bookings. Each showing has its own seat inventory, so the same seat can be booked once at each showing of a movie." },
      { label: "Seat Holds", value: "Customers can hold up to 8 selected seats for up to 5 minutes, and retrying confirmation returns the existing booking instead of creating a second one." },
      { label: "Organizer Dashboard", value: "Organizers manage their events, banners, showtimes, and seat inventory, with server-side ownership checks so one organizer cannot change another organizer's listings." },
      { label: "Testing", value: "The backend passes 38 automated tests." },
    ],
    tags: ["React", "Python", "FastAPI", "PostgreSQL", "Database Transactions", "REST APIs", "Ownership Checks", "Automated Testing", "Render"],
  },
  {
    id: "P-04",
    name: "AI-Powered Exercise Form Classification and Correction System",
    linkLabel: "Repository",
    linkHref: "https://github.com/Charles-Dsouza3/AI-Powered-exercise-form-classification-and-correction",
    // TODO: record a 10–15s screen capture of the live posture-correction UI
    // and drop it at /public/images/project-03-exercise-form.gif, then set
    // image below. This project has no visual right now — see README item 2.
    image: undefined,
    highlights: [
      { label: "Model", value: "Attention-Augmented Bidirectional LSTM over 30-frame temporal sequences, with OpenCV pose estimation and joint-angle biomechanical validation." },
      { label: "Real-time performance", value: "Live 30 FPS video feedback with automated rep-counting, served through an interactive PySide6 desktop GUI." },
      // TODO: add your actual classification accuracy / F1 here once you have it on hand —
      // left out rather than estimated, since a made-up number is worse than none.
    ],
    description:
      "Detects and corrects workout posture in real time for bicep curls and shoulder presses (correct vs. incorrect form), built with Python, TensorFlow, MediaPipe, and PySide6.",
    tags: ["Python", "TensorFlow / Keras", "MediaPipe", "Computer Vision", "Bi-LSTM + Attention", "PySide6"],
  },
  {
    id: "P-05",
    name: "LLM From Scratch",
    linkLabel: "Repository",
    linkHref: "https://github.com/Charles-Dsouza3/LLM-from-scratch",
    // TODO: same as above — a short clip of the Flask chat UI generating text
    // would go a long way here. See README item 2.
    image: undefined,
    highlights: [
      { label: "Architecture", value: "Custom GPT-style transformer built from scratch in PyTorch: multi-head masked self-attention, positional embeddings, layer normalization, and feedforward blocks." },
      { label: "Training", value: "Trained on a subset of OpenWebText for character-level generation, with greedy and multinomial sampling strategies." },
      // TODO: add final training/validation loss or perplexity here once you have it noted down.
    ],
    description:
      "A complete backend inference pipeline behind a clean, interactive web-based chat interface (Flask + Jinja2) with conversation history management and reset functionality.",
    tags: ["PyTorch", "Transformers", "Natural Language Processing", "Flask", "From Scratch"],
  },
];

export type SkillCategory = {
  category: string;
  items: { name: string; logo?: string }[];
};

const devicon = (slug: string, variant = "original") =>
  `https://raw.githubusercontent.com/devicons/devicon/master/icons/${slug}/${slug}-${variant}.svg`;

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    items: [
      { name: "HTML5", logo: devicon("html5") },
      { name: "CSS3", logo: devicon("css3") },
      { name: "JavaScript ES6+", logo: devicon("javascript") },
      { name: "React.js", logo: devicon("react") },
      { name: "Next.js (App Router)", logo: devicon("nextjs") },
      { name: "Tailwind CSS", logo: devicon("tailwindcss") },
      { name: "TypeScript", logo: devicon("typescript") },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", logo: devicon("nodejs") },
      { name: "Express.js", logo: devicon("express") },
      { name: "REST API Design" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "MongoDB", logo: devicon("mongodb") },
      { name: "MySQL", logo: devicon("mysql") },
      { name: "PostgreSQL", logo: devicon("postgresql") },
    ],
  },
  {
    category: "Languages",
    items: [
      { name: "Python", logo: devicon("python") },
      { name: "C++", logo: devicon("cplusplus") },
      { name: "Java", logo: devicon("java") },
    ],
  },
  {
    category: "AI / ML",
    items: [
      { name: "PyTorch", logo: devicon("pytorch") },
      { name: "TensorFlow", logo: devicon("tensorflow") },
      { name: "scikit-learn", logo: devicon("scikitlearn") },
      { name: "Hugging Face", logo: "https://raw.githubusercontent.com/simple-icons/simple-icons/master/icons/huggingface.svg" },
      { name: "Pandas", logo: devicon("pandas") },
      { name: "NumPy", logo: devicon("numpy") },
      { name: "LangChain", logo: "https://raw.githubusercontent.com/simple-icons/simple-icons/master/icons/langchain.svg" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", logo: devicon("git") },
      { name: "GitHub", logo: devicon("github") },
      { name: "Vercel", logo: devicon("vercel") },
      { name: "VS Code", logo: devicon("vscode") },
      { name: "npm", logo: devicon("npm", "original-wordmark") },
    ],
  },
];

export const education = {
  dateLabel: "2022 – 2026",
  school: "NMIMS, Navi Mumbai",
  degree: "B.Tech in Computer Engineering, with coursework spanning data structures, algorithms, and software engineering practice.",
  cgpa: "7.83",
  cgpaScale: "/ 10.0 CGPA",
};

export const community = {
  dateLabel: "42 Days",
  org: "Robin Hood Army",
  description:
    "Through hunger-relief volunteering and mentoring underprivileged children, I've developed leadership, communication, and teamwork skills that complement my engineering work.",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: profile.resumeHref, label: "Resume", external: true },
  { href: "#contact", label: "Contact" },
];
