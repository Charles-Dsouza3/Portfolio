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
  resumeHref: "/Charles_Dsouza_Resume-9eaa5a2e21b4.pdf",
  summary:
    "I’m an applied AI and full-stack engineer. I build web applications and AI workflows that help people find, understand, and act on information. My stack includes React, Next.js, and TypeScript for interfaces, Python and FastAPI or Node.js and Express for APIs, and PostgreSQL and ChromaDB for data storage and retrieval. I use LangChain and LangGraph to build agentic workflows and RAGAS to evaluate retrieval and response quality. I take projects from design through testing and deployment, with the goal of making them reliable enough for people to use in real workflows.",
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
    name: "VoiceLedger — Multilingual order processing",
    linkLabel: "Live Demo",
    linkHref: "https://voiceledger-studio.onrender.com",
    image: "/images/voiceledger.svg",
    description: "VoiceLedger turns spoken orders in English, Hindi and Hinglish into drafts that shop owners can check before updating stock.",
    highlights: [
      { label: "01 — The problem", value: "A customer asks for ten packets of sugar in a voice note, but the attached order sheet lists nine. A shop owner has to catch that difference while matching informal product names to catalogue entries, checking quantities and preparing an invoice. I built VoiceLedger to make those discrepancies visible before anyone changes stock, especially when customers switch between Hindi and English in the same message." },
      { label: "02 — The solution", value: "I used faster-whisper to transcribe recordings and combined catalogue rules with phrase mappings learned from development examples. LangGraph routes stock and price questions to lookups and turns purchase requests into editable drafts. The owner can compare each line with the transcript and attached document, correct quantities and approve the order. Only then does the backend deduct stock, prepare a draft invoice and create a follow-up." },
      { label: "03 — Results", value: "Across 90 synthetically generated text requests split evenly between English, Hindi and Hinglish, item recall rose from 73% to 89% and complete extraction rose from 23% to 63%. Final item precision reached 97%. The test examples shared templates with the development set. In a separate check on five development recordings, the local Whisper small pipeline recovered 9 of 10 items, up from 6 of 10." },
    ],
    tags: ["Next.js", "React", "TypeScript", "Python", "FastAPI", "faster-whisper", "LangGraph", "Pydantic", "RapidFuzz", "RapidOCR", "PyMuPDF", "SQLAlchemy", "Neon PostgreSQL", "Neon Auth", "Docker", "Render"],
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
      { label: "Reliability & Testing", value: "When the primary satellite feed failed on Render, the AMSAT fallback served 95 satellites, including the ISS and Tiangong. The backend passes 58 automated tests, including tests for the satellite and GDACS fallbacks." },
    ],
    tags: ["Next.js", "React", "TypeScript", "Three.js", "Leaflet", "Node.js / Express", "WebSockets", "Neon PostgreSQL", "Groq LLM", "3D Globe", "Real-time Data", "Fallback Design", "Automated Testing", "Vercel + Render"],
  },
  {
    id: "P-03",
    name: "RouteForge — AI assistant with read-only data analysis",
    linkLabel: "Live Demo",
    linkHref: "https://routeforge-pied.vercel.app",
    image: "/images/routeforge.svg",
    description: "RouteForge lets users ask questions about code, notes and business data, then inspect the sources or SQL behind an answer.",
    highlights: [
      { label: "01 — The problem", value: "A simple question like “Which products sold the most last month?” can require a model to choose a data source, write SQL and explain the result. A plausible answer can hide a faulty query. Giving the same assistant access to email and repositories introduces another risk. A request to summarize a discussion might lead to an unintended message or code change if the model can write directly." },
      { label: "02 — The solution", value: "I built a React workspace and a Python CLI that route requests between small and large models. The CLI uses MCP tools for retrieval and SQLGlot to validate a single SELECT statement. SQLite independently enforces read-only access and limits execution time. In the web app, users can inspect generated queries and charts. Sending an email or committing a file requires explicit confirmation in the browser." },
      { label: "03 — Results", value: "I replayed 34 scripted cases against each of three strategies, using the small model path, the large model path and automatic routing. All 102 checks passed. Each run covered 24 reference SQL queries, six requests that should be refused and four tool tasks. The replay verifies query execution, refusal handling and tool integration. Measuring model accuracy or latency requires a separate run with live inference." },
    ],
    tags: ["React", "JavaScript", "Vite", "Python", "Starlette", "Uvicorn", "PostgreSQL", "SQLite", "SQLGlot", "MCP", "Pydantic", "Typer", "OpenRouter", "Groq", "pytest", "Vercel", "Render"],
  },
  {
    id: "P-04",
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
    id: "P-05",
    name: "Kinetic — AI-Powered Fitness & Exercise Form Analysis Platform",
    linkLabel: "Live Demo",
    linkHref: "https://kinetic-fitness.onrender.com",
    image: "/images/kinetic-fitness.png",
    description:
      "Kinetic brings real-time exercise coaching, workout planning and progress tracking together in a computer vision-powered fitness assistant.",
    highlights: [
      { label: "01 — The problem", value: "People training alone can log workouts but often lack immediate feedback on posture and range of motion. Hiring a personal trainer for every session can be expensive." },
      { label: "02 — The solution", value: "Built a full-stack fitness assistant that analyzes webcam footage or uploaded videos. MediaPipe tracks 33 skeletal landmarks to calculate joint angles, identify movement phases and count repetitions. On-screen overlays and spoken cues help users adjust their form." },
      { label: "03 — Results & technical achievements", value: "The searchable library covers 226 exercises across 12 muscle groups, with instructions, visual previews and primary and secondary muscle targets. Users can customize 9 programs from beginner to advanced and rotate or play 5 interactive Three.js demonstrations." },
      { label: "Real-time form analysis", value: "Supports 5 exercises including bicep curls, shoulder presses, push-ups, pull-ups and chest presses." },
      { label: "Evaluation and testing", value: "An experimental Random Forest classifier distinguished bicep curls from shoulder presses with 77.8% accuracy on 9 held-out videos. The JavaScript test suite passed 18/18 tests." },
      { label: "Cloud deployment", value: "Authenticated accounts sync workout history to PostgreSQL and support CSV exports." },
    ],
    tags: ["React.js", "JavaScript", "HTML5", "CSS3", "Vite", "MediaPipe", "OpenCV", "Scikit-learn", "Random Forest", "NumPy", "Python", "FastAPI", "Uvicorn", "Three.js", "Anime.js", "PostgreSQL", "Neon", "Web Workers", "Web Speech API", "Argon2", "Session-based Authentication", "Docker", "Render", "Git", "GitHub"],
  },
  {
    id: "P-06",
    name: "BookEase: A Full-Stack Event Ticket Booking Platform",
    linkLabel: "Live Demo",
    linkHref: "https://bookease-charles.onrender.com",
    image: "/images/project-03-bookease.png",
    description:
      "Two customers can see the same seat as available and try to reserve it at the same time. BookEase brings event discovery, showtime selection, seat picking, checkout, and booking history into one responsive React interface, and lets organizers manage their own events without being able to change another organizer's listings.",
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
    id: "P-07",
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

export const skills = [
  {
    category: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "SQL", "C++", "Java"],
  },
  {
    category: "AI agents & retrieval",
    items: ["LangChain", "LangGraph", "RAG", "ChromaDB", "OpenAI", "Groq", "Multimodal LLMs", "RAGAS", "LangSmith"],
  },
  {
    category: "Machine learning & computer vision",
    items: ["PyTorch", "Transformers", "TensorFlow", "Hugging Face", "MediaPipe", "OpenCV", "scikit-learn", "Random Forest", "NumPy", "Pandas"],
  },
  {
    category: "Frontend & 3D",
    items: ["React.js", "Next.js", "Vite", "HTML5", "CSS3", "Tailwind CSS", "Three.js", "Anime.js", "Leaflet", "Web Workers", "Web Speech API"],
  },
  {
    category: "Backend & APIs",
    items: ["FastAPI", "Uvicorn", "Flask", "Jinja2", "Node.js", "Express.js", "REST APIs", "WebSockets"],
  },
  {
    category: "Databases & authentication",
    items: ["PostgreSQL", "Neon", "MongoDB", "MySQL", "Database transactions", "Firebase Auth", "Argon2", "Session-based authentication"],
  },
  {
    category: "Testing & deployment",
    items: ["pytest", "GitHub Actions", "Docker", "Render", "Vercel", "Git", "GitHub", "npm"],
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
