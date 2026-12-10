export const meta = {
  name: "Akandwanaho Jonan",
  title: "Software Engineer",
  tagline: "Software engineer working across the full stack, cloud infrastructure, cybersecurity, and machine learning.",
  bio: "I design and build production systems — from distributed backends and cloud-native infrastructure to security-focused architectures, machine learning pipelines, and cross-platform applications. Working remotely with clients in Uganda, Japan, and beyond.",
  about: [
    "I'm a software engineer with deep hands-on experience spanning full-stack development, cloud computing, cybersecurity, DevOps, and machine learning. I've shipped production systems for clients in Uganda and Japan, led engineering teams, and published applied research at the intersection of software and medicine.",
    "My engineering work covers FastAPI and Next.js backends, cloud-native deployments, containerised infrastructure, security architecture, mobile applications, and ML pipelines across vision, speech, and natural language. I hold every project to the same bar: clean architecture, documented decisions, and software that is resilient in production.",
    "I contribute to open-source projects and community development initiatives — building tools, reviewing code, and helping grow the technical ecosystem in East Africa and beyond. I believe the craft of engineering extends past shipping features; it includes knowledge transfer, mentorship, and making the broader community stronger.",
    "Outside client work I conduct applied research — recently on medical visual question answering, multilingual civic information systems, and AI-assisted communication — and I write to sharpen my own thinking on hard engineering problems.",
  ],
  location: "East Africa",
  now: "Software Engineer, Akademia — Tokyo, Japan (remote)",
  email: "akandwanahojonan256@gmail.com",
  whatsapp: "https://wa.me/256756348528",
  github: "https://github.com/RWANGOGA",
  huggingface: "https://huggingface.co/Akandwanaho",
  status: "Available for new work",
};

export const education = [
  {
    level: "Secondary",
    institution: "Ntare School",
    credential: "Uganda Advanced Certificate of Education",
    period: "",
  },
  {
    level: "Undergraduate",
    institution: "Makerere University",
    credential: "Bachelor of Science in Computer Science",
    period: "2024 — 2028",
  },
];

export const disciplines = [
  {
    title: "Full-Stack Engineering",
    description: "End-to-end product development from database schema to user interface. FastAPI, Next.js, PostgreSQL, React, Flutter.",
  },
  {
    title: "Cloud & DevOps",
    description: "Cloud-native deployments, CI/CD pipelines, containerised infrastructure with Docker, Nginx reverse proxies, and infrastructure-as-code practices.",
  },
  {
    title: "Cybersecurity",
    description: "Security architecture, penetration testing, network security, role-based access control, audit logging, and secure authentication systems.",
  },
  {
    title: "Machine Learning",
    description: "ML pipelines for vision, speech, and language tasks. Model fine-tuning with LoRA, retrieval-augmented generation, and explainability with SHAP and LIME.",
  },
  {
    title: "Research",
    description: "Applied research in medical AI, multilingual NLP, and civic technology. IEEE-format papers and cross-disciplinary collaboration.",
  },
  {
    title: "Open Source & Community",
    description: "Open-source contributions, community development, mentorship, and building technical capacity across East Africa.",
  },
];

export const skills = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "Dart", "SQL"],
  },
  {
    category: "Frontend & Mobile",
    items: ["Next.js", "React", "Three.js", "Flutter", "React Native", "Expo"],
  },
  {
    category: "Backend & Infrastructure",
    items: ["FastAPI", "PostgreSQL", "PostGIS", "Redis", "Docker", "Nginx", "SQLModel"],
  },
  {
    category: "Cloud & DevOps",
    items: ["Cloud deployment", "CI/CD", "Infrastructure as code", "Containerisation", "Reverse proxies"],
  },
  {
    category: "Cybersecurity",
    items: ["Penetration testing", "Network security", "RBAC", "Audit logging", "JWT / OAuth2", "Secure architecture"],
  },
  {
    category: "Machine Learning",
    items: ["Hugging Face", "LoRA fine-tuning", "RAG", "Whisper", "SHAP / LIME", "CNN-BiLSTM", "Vision-language models"],
  },
];

export type Project = {
  id: string;
  tag: string;
  title: string;
  description: string;
  url?: string;
};

export const projects: Project[] = [
  {
    id: "ai-dojo",
    tag: "Platform",
    title: "AI Dojo — Japanese Language Trainer",
    description:
      "AI-Dojo is a role-play language trainer: learners hold real-time voice conversations with AI characters across 100+ scenarios in 30+ languages — restaurants, travel, business, healthcare, shopping, and school life — and get instant feedback on pronunciation, grammar, and fluency, with XP, streaks, and a no-signup tryout.",
    url: "https://dojojapanese.com",
  },
  {
    id: "ai-avatar",
    tag: "Platform",
    title: "AI Avatar & Interview Platform",
    description:
      "Embeddable 3D avatar platform for enterprise and education, built for Akademia. Lifelike avatars talk by voice and text through candidate interviews, medical intake, sales demos, meeting translation, and language role-play, with viseme lip-sync and iframe embedding. Three.js/VRM frontend, FastAPI with PostgreSQL and Redis, Deepgram, Groq, and Edge-TTS; I led a nine-person team.",
    url: "https://ai-avatar.akademia.co.jp",
  },
  {
    id: "dyna-wisdom",
    tag: "Full-stack",
    title: "Dyna Wisdom Uganda — ai-pod.net",
    description:
      "Dyna Wisdom Uganda's product site — a portfolio page walking through the Akademia line: AI Avatar, Virtual World, AI POD daily reporting, UgaJapa translation API, AI Dojo, and AI Recruiter, each with where to try it. Next.js with Framer Motion, FastAPI backend, Resend email, Docker and Nginx; I handled the rebrand end-to-end.",
    url: "https://ai-pod.net/products",
  },
  {
    id: "medical-vqa",
    tag: "Research",
    title: "Medical Visual Question Answering",
    description:
      "Comparative study across text-only, vision-only, and multimodal fusion architectures on a merged dataset of 41,909 examples drawn from SLAKE, VQA-RAD, and PathVQA. The fusion model reached 64.6% accuracy versus 56.5% for the text baseline.",
  },
  {
    id: "simtack",
    tag: "Health",
    title: "Simtack — Clinical Triage System",
    description:
      "A tactile human digital twin for accessible medical triage. Flutter web and FastAPI, with a 3D anatomical body map patients point at to localise symptoms, SHAP-based explainability for clinical decisions, and a RAG module over anatomy texts. Runs offline; IEEE Access paper under revision.",
    url: "https://rwangoga.github.io/Simulation-app",
  },
  {
    id: "amr-cds",
    tag: "Health",
    title: "AMR-CDS",
    description:
      "Steward AMR — antimicrobial-resistance surveillance and stewardship for Ugandan hospitals, offline-ready as a web app or Android APK. Search organisms and antibiotics, read antibiograms, track consumption in AMC/DDD, follow UCG 2023 guidance and WHO AWaRe, plus a clinical assistant. FastAPI and SQLModel on PostgreSQL, Expo React Native client, and a discussion channel restricted to verified medical staff.",
    url: "https://rwangoga.github.io/medical/",
  },
  {
    id: "landtrack",
    tag: "Civic",
    title: "LandTrack Uganda",
    description:
      "Land records and boundary verification platform. FastAPI backend, PostGIS for geospatial queries and boundary overlap detection, React frontend. I owned the authentication system, role-based access control, and audit logging layer.",
  },
  {
    id: "civic-info",
    tag: "Research",
    title: "Multilingual Civic Information Platform",
    description:
      "Co-authored research published at NCC 2026 on engineering civic information systems that remain accessible across the linguistic diversity of Uganda.",
  },
  {
    id: "internship-platform",
    tag: "Web",
    title: "Global Internship & Jobs Platform",
    description:
      "BrighterWorks — the placement office in software. Connects students, graduates, universities, and employers through verified placements, and publishes every listing's requirements (eligible courses, minimum grade, documents, supervisor testimonial) so students see their eligibility before applying. Browsing needs no account.",
    url: "https://rwangoga.github.io/Global-inetrnship",
  },
  {
    id: "mu-katale",
    tag: "Commerce",
    title: "Mu Katale — Market Platform",
    description:
      "A central marketplace for fresh produce around Wandegeya Market. Shoppers browse farm-sourced vegetables and fruit with per-farm pricing in Ugandan shillings and live stock status, while vendors list their own harvests for households, hotels, schools, and restaurants.",
    url: "https://rwangoga.github.io/clone-central-market-repo/",
  },
  {
    id: "lingua-bridge",
    tag: "Education",
    title: "LinguaBridge",
    description:
      "One-to-one English tutoring platform targeting learners in Japan and Vietnam. Nine-screen application built with Next.js, TypeScript, and a FastAPI backend. Designed around scheduled live sessions.",
    url: "https://langapp-1.onrender.com",
  },
  {
    id: "fluent-ai",
    tag: "Research",
    title: "FluentAI",
    description:
      "Stuttering detection system combining a CNN-BiLSTM classifier with Whisper for transcription, intended for integration into AI-assisted communication tools.",
  },
  {
    id: "tools",
    tag: "Tools",
    title: "LetDoc & Christ-Like",
    description:
      "LetDoc is a document generation tool with LaTeX PDF export and in-browser PDF utilities. Christ-Like is a Bible reader and audio player with an admin dashboard, built on Next.js and FastAPI.",
  },
];
