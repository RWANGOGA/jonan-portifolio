export const meta = {
  name: "Jonan Akandwanaho",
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
      "Immersive Japanese language role-play trainer. Learners practice real-time voice conversations with AI characters across 8+ realistic scenario domains — restaurants, travel, business, healthcare, shopping, and school life — with instant feedback, XP, and streak tracking.",
    url: "https://dojojapanese.com",
  },
  {
    id: "ai-avatar",
    tag: "Platform",
    title: "AI Avatar & Interview Platform",
    description:
      "Multilingual conversational platform built for Akademia. Three.js/VRM avatar frontend, FastAPI backend with PostgreSQL and Redis, Deepgram for speech recognition, Groq for language generation, and Edge-TTS for synthesis. Supports English and Japanese. Led a nine-person engineering team.",
    url: "https://ai-avatar.akademia.co.jp",
  },
  {
    id: "dyna-wisdom",
    tag: "Full-stack",
    title: "Dyna Wisdom Uganda — ai-pod.net",
    description:
      "Full production rebuild for a consulting firm. Next.js frontend with Framer Motion, FastAPI backend, transactional email via Resend, containerised with Docker, and deployed behind Nginx. Handled the rebrand end-to-end.",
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
      "Flutter and FastAPI triage application designed for patients with speech impairments. Features a 3D anatomical body map for symptom localisation, SHAP-based explainability for clinical decisions, and a RAG module over anatomy reference texts. IEEE Access paper under revision.",
    url: "https://rwangoga.github.io/Simulation-app",
  },
  {
    id: "amr-cds",
    tag: "Health",
    title: "AMR-CDS",
    description:
      "Antimicrobial resistance clinical decision support system. FastAPI and SQLModel backend with a PostgreSQL data layer, Expo React Native mobile client, and a discussion channel restricted to verified medical staff.",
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
      "Web platform for connecting students and graduates with internship and employment opportunities across borders.",
    url: "https://rwangoga.github.io/Global-inetrnship",
  },
  {
    id: "mu-katale",
    tag: "Commerce",
    title: "Mu Katale — Market Platform",
    description:
      "Central digital marketplace serving hotels, schools, restaurants, and households around Wandegeya Market. Vendor tools for inventory management, order tracking, and payment processing.",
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
