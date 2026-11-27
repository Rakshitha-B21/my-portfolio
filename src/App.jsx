import { useEffect, useState } from "react";
import profileImg from "./assets/profile.png";

const EMAIL_ADDRESS = "jeevanurakshabm@gmail.com";

const navItems = [
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "DSA & Coding", href: "#coding", id: "coding" },
  { label: "Clubs", href: "#clubs", id: "clubs" },
];

const interestAreas = [
  "Software Development",
  "Backend Development",
  "AI / ML",
  "Data Structures & Algorithms",
  "Web Development",
];

const socialProfiles = [
  {
    name: "GitHub",
    handle: "@Rakshitha-B21",
    href: "https://github.com/Rakshitha-B21",
    kind: "github",
  },
  {
    name: "LinkedIn",
    handle: "rakshitha-b",
    href: "https://www.linkedin.com/in/rakshitha-b-21oct2006/",
    kind: "linkedin",
  },
  {
    name: "LeetCode",
    handle: "@Rakshitha__B_",
    href: "https://leetcode.com/u/Rakshitha__B_/",
    kind: "code",
  },
  {
    name: "CodeForces",
    handle: "@Rakshitha_B_",
    href: "https://codeforces.com/profile/Rakshitha_B_",
    kind: "chart",
  },
  {
    name: "CodeChef",
    handle: "@sit_1si24cs137",
    href: "https://www.codechef.com/users/sit_1si24cs137",
    kind: "terminal",
  },
  {
    name: "GeeksforGeeks",
    handle: "@rakshithab21",
    href: "https://www.geeksforgeeks.org/profile/rakshithab21",
    kind: "brackets",
  },
];

const stats = [
  {
    value: "500",
    suffix: "+",
    label: "LeetCode Problems Solved",
    detail: "Consistent algorithmic & DSA practice",
    icon: "code",
  },
  {
    value: "12",
    suffix: "+",
    label: "Technologies & Skills",
    detail: "Languages, web stack, databases & CS core",
    icon: "layers",
  },
  {
    value: "02",
    suffix: "",
    label: "Featured Projects",
    detail: "Full-stack & AI dashboard applications",
    icon: "spark",
  },
];

const journeyChapters = [
  {
    id: "dsa",
    index: "01",
    title: "Problem Solving & DSA",
    subtitle: "500+ LeetCode problems & competitive practice",
    summary:
      "Sharpening analytical thinking and algorithmic speed through consistent practice on LeetCode, CodeForces, CodeChef, and GeeksforGeeks.",
    focusTags: ["C++", "Java", "Python", "Data Structures and Algorithms"],
  },
  {
    id: "backend-web",
    index: "02",
    title: "Web & Backend Engineering",
    subtitle: "From clean interfaces to APIs and databases",
    summary:
      "Building practical web experiences with React, Node.js, Express, MongoDB, and SQL—like powering event registrations for Writofest 2K26.",
    focusTags: ["React", "Node.js", "MongoDB", "SQL", "HTML & CSS"],
  },
  {
    id: "ai-ml",
    index: "03",
    title: "Exploring AI / ML & Dashboards",
    subtitle: "Turning data into intelligent user experiences",
    summary:
      "Investigating how AI workflows pair with modern frontend dashboards to surface clear, actionable insights in projects like VaultSense AI.",
    focusTags: ["Python", "AI", "React", "Dashboard"],
  },
  {
    id: "communities",
    index: "04",
    title: "Campus Tech & Creative Teams",
    subtitle: "Decoders (SIT) & ScriptInk",
    summary:
      "Collaborating with peers in coding events, website design, and technical coordination—growing through shared curiosity and teamwork.",
    focusTags: ["Decoders · SIT", "ScriptInk", "Team Collaboration"],
  },
];

const skillCategories = [
  "All",
  "Languages",
  "Web & Backend",
  "Databases & Tools",
  "Core CS",
];

const skills = [
  {
    name: "C++",
    short: "C++",
    category: "Languages",
    role: "Competitive DSA & Systems",
    domains: ["DSA", "Software Dev"],
  },
  {
    name: "Java",
    short: "JV",
    category: "Languages",
    role: "OOP & Algorithmic Logic",
    domains: ["DSA", "Backend"],
  },
  {
    name: "Python",
    short: "PY",
    category: "Languages",
    role: "Scripting & AI / ML",
    domains: ["AI / ML", "DSA"],
  },
  {
    name: "JavaScript",
    short: "JS",
    category: "Languages",
    role: "Interactive Web Logic",
    domains: ["Web Dev", "Backend"],
  },
  {
    name: "HTML & CSS",
    short: "UI",
    category: "Web & Backend",
    role: "Semantic Markup & Styling",
    domains: ["Web Dev"],
  },
  {
    name: "React",
    short: "⚛",
    category: "Web & Backend",
    role: "Component UI Architecture",
    domains: ["Web Dev", "Writofest 2K26", "VaultSense AI"],
  },
  {
    name: "Node.js",
    short: "ND",
    category: "Web & Backend",
    role: "Server-Side JavaScript",
    domains: ["Backend", "Web Dev"],
  },
  {
    name: "Web Development",
    short: "</>",
    category: "Web & Backend",
    role: "End-to-End Applications",
    domains: ["Web Dev", "Writofest 2K26"],
  },
  {
    name: "MongoDB",
    short: "DB",
    category: "Databases & Tools",
    role: "Document Data Modelling",
    domains: ["Backend", "Writofest 2K26"],
  },
  {
    name: "SQL",
    short: "SQL",
    category: "Databases & Tools",
    role: "Relational Queries & Schemas",
    domains: ["Backend", "Software Dev"],
  },
  {
    name: "Git & GitHub",
    short: "⑂",
    category: "Databases & Tools",
    role: "Version Control & Workflows",
    domains: ["Software Dev", "Teamwork"],
  },
  {
    name: "Data Structures and Algorithms",
    short: "DSA",
    category: "Core CS",
    role: "Complexity & Problem Solving",
    domains: ["DSA", "500+ LeetCode"],
  },
];

const projects = [
  {
    number: "01",
    id: "missing-person-identification",
    name: "Missing Person Identification System",
    category: "AI-POWERED COMPUTER VISION",
    status: "Face Recognition",
    statusTone: "progress",
    previewType: "vision",
    description:
      "Processes CCTV footage to rank potential matches against missing-person references using facial similarity.",
    details:
      "Uses OpenCV and Python to process CCTV video, RetinaFace to detect and extract faces, and ResNet50 to extract facial features for matching. Potential candidates are ranked by similarity score.",
    highlights: [
      "OpenCV and Python processing for CCTV video",
      "RetinaFace face detection and extraction",
      "ResNet50 facial feature extraction for matching",
      "Ranked matching candidates with similarity scores",
    ],
    architecture:
      "CCTV Video → OpenCV / Python → RetinaFace → ResNet50 Features → Ranked Matches",
    tech: ["Python", "OpenCV", "RetinaFace", "ResNet50"],
    repositoryUrl: null,
    liveDemoUrl: null,
    showExternalLinks: false,
  },
  {
    number: "02",
    id: "vaultsense-ai",
    name: "VaultSense AI",
    category: "AI + MODERN DASHBOARD",
    status: "In Progress",
    statusTone: "progress",
    previewType: "dashboard",
    description:
      "An AI-focused project with a modern dashboard and intelligent insights.",
    details:
      "Currently in active development—focused on pairing an intuitive React + Vite interface with structured dashboard views and AI-driven insights.",
    highlights: [
      "Clean dashboard architecture designed for clarity and quick scanning",
      "Intelligent insights workflow tailored for modern web presentation",
      "Modular React + Vite setup under active iteration",
    ],
    architecture: "React + Vite Dashboard → AI Insights Layer",
    tech: ["React", "Vite", "AI", "Dashboard"],
    repositoryUrl: null,
    liveDemoUrl: null,
  },
];

const codingPlatforms = [
  {
    id: "leetcode",
    name: "LeetCode",
    short: "LC",
    handle: "@Rakshitha__B_",
    url: "https://leetcode.com/u/Rakshitha__B_/",
    focus: "Core DSA, algorithms, and daily problem solving",
    verifiedMilestone: "500+ Problems Solved",
    apiUrl: "https://leetcode-stats.tashif.codes/Rakshitha__B_/stats",
  },
  {
    id: "codeforces",
    name: "CodeForces",
    short: "CF",
    handle: "@Rakshitha_B_",
    url: "https://codeforces.com/profile/Rakshitha_B_",
    focus: "Timed competitive programming contests and speed",
    verifiedMilestone: "Active Competitive Profile",
    apiUrl: "https://codeforces.com/api/user.info?handles=Rakshitha_B_",
  },
  {
    id: "codechef",
    name: "CodeChef",
    short: "CC",
    handle: "@sit_1si24cs137",
    url: "https://www.codechef.com/users/sit_1si24cs137",
    focus: "Rated contests and structured problem-solving drills",
    verifiedMilestone: "SIT Competitive Handle",
    apiUrl: null,
  },
  {
    id: "gfg",
    name: "GeeksforGeeks",
    short: "GFG",
    handle: "@rakshithab21",
    url: "https://www.geeksforgeeks.org/profile/rakshithab21",
    focus: "Topic-wise DSA fundamentals and practice sets",
    verifiedMilestone: "DSA Practice Profile",
    apiUrl: "https://gfg-stats.tashif.codes/rakshithab21/stats",
  },
];

const clubs = [
  {
    number: "01",
    name: "Decoders",
    role: "Member",
    category: "Technical Club · SIT",
    description:
      "A technical club at SIT that brings students together through coding activities, technical events, and competitions.",
    responsibilities: [
      "Participating in coding activities and competitions",
      "Engaging in technical events and collaborative learning",
      "Connecting with peers who share an interest in technology",
    ],
    tags: ["Coding", "Technology", "Teamwork"],
  },
  {
    number: "02",
    name: "ScriptInk",
    role: "Member",
    category: "Creative & Technical Community",
    description:
      "A community where creativity and technology come together through web development, design, and campus events.",
    responsibilities: [
      "Website development and design",
      "Event organization and coordination",
      "Team collaboration",
    ],
    tags: ["Web Development", "Design", "Events"],
  },
];

function ProfileIcon({ kind }) {
  switch (kind) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.97c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a2.02 2.02 0 1 0 0 4.04 2.02 2.02 0 0 0 0-4.04ZM20.44 13.02c0-3.03-1.62-4.76-4.19-4.76-1.82 0-2.78 1-3.25 1.72V8.5H9.63c.04.99 0 11 0 11H13v-6.14c0-.34.03-.67.13-.91.27-.67.89-1.36 1.93-1.36 1.36 0 1.99 1.04 1.99 2.57v5.84h3.39v-6.48Z"
          />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 19h16M7 15v-4M12 15V6M17 15v-7" />
        </svg>
      );
    case "terminal":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="m6 8 4 4-4 4M12 16h6" />
          <rect x="3" y="4" width="18" height="16" rx="3" />
        </svg>
      );
    case "brackets":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7 3 12l5 5M16 7l5 5-5 5M13.5 5.5l-3 13" />
        </svg>
      );
    case "code":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="m9 8-4 4 4 4M15 8l4 4-4 4" />
        </svg>
      );
  }
}

function StatIcon({ kind }) {
  if (kind === "layers") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="m12 3 9 4.5-9 4.5-9-4.5L12 3Zm-9 9 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
      </svg>
    );
  }
  if (kind === "spark") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9h18M8 14h4M8 17h7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 9-3 3 3 3M15 9l3 3-3 3M13 7l-2 10" />
    </svg>
  );
}

function ProjectPreview({ type, name }) {
  if (type === "vision") {
    return (
      <div className="project-preview vision-preview" aria-hidden="true">
        <div className="preview-window-bar">
          <div className="preview-url">CCTV FRAME · FACE ANALYSIS</div>
        </div>
        <div className="preview-canvas vision-canvas">
          <div className="vision-frame">
            <span className="vision-frame-label">FRAME ANALYSIS</span>
            <div className="vision-detection-box" />
            <svg className="vision-face-art" viewBox="0 0 120 140" fill="none">
              <path
                className="vision-face-fill"
                d="M60 26c-15 0-24 12-24 29 0 18 11 34 24 34s24-16 24-34c0-17-9-29-24-29Z"
              />
              <path
                className="vision-face-lines"
                d="M47 58h5m16 0h5M48 73c7 7 17 7 24 0"
              />
              <path
                className="vision-face-lines"
                d="M23 130c4-22 17-34 37-34s33 12 37 34"
              />
            </svg>
            <span className="vision-detection-label">FACE DETECTED</span>
          </div>
          <div className="vision-match-panel">
            <div className="vision-match-heading">
              <span>RANKED MATCHES</span>
              <span>SIMILARITY</span>
            </div>
            <div className="vision-match-row is-top-match">
              <span>01</span>
              <i />
            </div>
            <div className="vision-match-row is-second-match">
              <span>02</span>
              <i />
            </div>
            <div className="vision-match-row is-third-match">
              <span>03</span>
              <i />
            </div>
            <div className="vision-model-tags">
              <span>RetinaFace</span>
              <span>ResNet50</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview" aria-hidden="true">
      <div className="preview-window-bar">
        <span />
        <span />
        <span />
        <div className="preview-url">vaultsense-ai · preview</div>
      </div>
      <div className="preview-canvas">
        <div className="preview-pill">AI Insights Engine</div>
        <div className="preview-heading">{name}</div>
        <div className="preview-chart">
          <span style={{ height: "42%" }} />
          <span style={{ height: "68%" }} />
          <span style={{ height: "54%" }} />
          <span style={{ height: "86%" }} />
          <span style={{ height: "72%" }} />
          <span style={{ height: "94%" }} />
        </div>
      </div>
    </div>
  );
}

function parsePlatformStats(platformId, raw) {
  if (!raw) return null;

  if (platformId === "codeforces") {
    if (raw.status !== "OK" || !Array.isArray(raw.result) || !raw.result[0]) {
      return null;
    }
    const user = raw.result[0];
    return {
      primaryLabel: "Current Rating",
      primaryValue: user.rating != null ? String(user.rating) : "Unrated",
      rows: [
        { label: "Rank", value: user.rank || "Participant" },
        { label: "Max Rating", value: user.maxRating != null ? String(user.maxRating) : "—" },
        { label: "Handle", value: user.handle || "Rakshitha_B_" },
      ],
      ringPercent: user.rating ? Math.min(100, Math.round((user.rating / 2000) * 100)) : 50,
      ringLabel: user.rating ? String(user.rating) : "CF",
      ringSub: "rating",
    };
  }

  const data = raw?.data ?? raw;
  if (!data || (raw?.status && !["success", "ok"].includes(String(raw.status).toLowerCase()))) {
    return null;
  }

  const diff = data.byDifficulty ?? {};
  const easy = data.easySolved ?? diff.easy ?? diff.basic ?? null;
  const medium = data.mediumSolved ?? diff.medium ?? null;
  const hard = data.hardSolved ?? diff.hard ?? null;
  const total =
    data.totalSolved ??
    (easy !== null || medium !== null || hard !== null
      ? (easy ?? 0) + (medium ?? 0) + (hard ?? 0)
      : null);

  if (typeof total !== "number") return null;

  const rows = [
    { label: "Total Solved", value: total.toLocaleString() },
    ...(easy != null ? [{ label: "Easy / Basic", value: easy.toLocaleString() }] : []),
    ...(medium != null ? [{ label: "Medium", value: medium.toLocaleString() }] : []),
    ...(hard != null ? [{ label: "Hard", value: hard.toLocaleString() }] : []),
    ...(data.totalActiveDays != null
      ? [{ label: "Active Days", value: Number(data.totalActiveDays).toLocaleString() }]
      : []),
  ];

  const denom = platformId === "leetcode" ? 1000 : 1000;
  return {
    primaryLabel: "Total Solved",
    primaryValue: total.toLocaleString(),
    rows,
    ringPercent: Math.min(100, Math.max(12, Math.round((total / denom) * 100))),
    ringLabel: `${total}+`,
    ringSub: "solved",
  };
}

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    const saved = window.localStorage.getItem("portfolio-theme");
    return saved === "dark" || saved === "light" ? saved : "light";
  });

  const [activeChapterId, setActiveChapterId] = useState("dsa");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activePlatformId, setActivePlatformId] = useState("leetcode");
  const [platformStats, setPlatformStats] = useState({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      const tag = event.target?.tagName?.toLowerCase();
      const isTyping = tag === "input" || tag === "textarea" || event.target?.isContentEditable;
      if (!isTyping && (event.key === "t" || event.key === "T") && !event.metaKey && !event.ctrlKey) {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (!sections.length) return undefined;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
    return () => sectionObserver.disconnect();
  }, []);

  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    if (!revealEls.length) return undefined;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12px 0px", threshold: 0.01 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onEscape = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onEscape);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onEscape);
    };
  }, [selectedProject]);

  useEffect(() => {
    const controller = new AbortController();

    codingPlatforms.forEach((platform) => {
      if (!platform.apiUrl) return;
      fetch(platform.apiUrl, { signal: controller.signal, headers: { Accept: "application/json" } })
        .then((res) => {
          if (!res.ok) throw new Error("Unavailable");
          return res.json();
        })
        .then((raw) => {
          const parsed = parsePlatformStats(platform.id, raw);
          if (parsed) {
            setPlatformStats((prev) => ({
              ...prev,
              [platform.id]: { status: "live", data: parsed },
            }));
          }
        })
        .catch((err) => {
          if (err.name !== "AbortError") {
            setPlatformStats((prev) => ({
              ...prev,
              [platform.id]: { status: "fallback", data: null },
            }));
          }
        });
    });

    return () => controller.abort();
  }, []);

  const filteredSkills =
    activeFilter === "All"
      ? skills
      : skills.filter((item) => item.category === activeFilter);

  const activeChapter =
    journeyChapters.find((c) => c.id === activeChapterId) ?? journeyChapters[0];

  const activePlatform =
    codingPlatforms.find((p) => p.id === activePlatformId) ?? codingPlatforms[0];

  const activePlatformState = platformStats[activePlatform.id];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  const handleFormChange = (event) => {
    setContactForm((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${contactForm.name}`);
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`
    );
    setFormSent(true);
    window.setTimeout(() => setFormSent(false), 4000);
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="page-shell">
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="navbar">
        <div className="navbar-inner">
          <a
            className="logo"
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="logo-mark">
              RB<span className="logo-dot">.</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={activeSection === item.id ? "is-active" : ""}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              title="Toggle theme (Shortcut: T)"
            >
              {theme === "light" ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path
                    strokeLinecap="round"
                    d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"
                  />
                </svg>
              )}
            </button>

            <a href="#contact" className="nav-button">
              Contact <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="mobile-nav" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={activeSection === item.id ? "is-active" : ""}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mobile-nav-cta"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact ↗
            </a>
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow-pill">
                <span className="eyebrow-dot" aria-hidden="true" />
                <span>COMPUTER SCIENCE STUDENT · WEB DEVELOPER</span>
              </div>

              <h1>
                Hi, I&apos;m <span className="hero-name">Rakshitha B.</span>
              </h1>

              <h2 className="hero-subtitle">
                Aspiring Software Engineer
                <span className="dot-sep" aria-hidden="true" />
                Backend &amp; Web
                <span className="dot-sep" aria-hidden="true" />
                AI/ML &amp; DSA
              </h2>

              <p className="hero-description">
                I build web experiences, solve coding problems, and turn ideas
                into projects. Always learning, always building.
              </p>

              <div className="hero-buttons">
                <a className="button primary" href="#projects">
                  Explore My Work <span className="arrow" aria-hidden="true">↗</span>
                </a>

                <a className="button secondary" href="#contact">
                  Let&apos;s Connect
                </a>
              </div>

              <div className="hero-metrics" aria-label="Quick highlights">
                <div>
                  <strong>500+</strong>
                  <span>LeetCode solved</span>
                </div>
                <div>
                  <strong>12+</strong>
                  <span>Core technologies</span>
                </div>
                <div>
                  <strong>02</strong>
                  <span>Featured projects</span>
                </div>
              </div>
            </div>

            <aside className="hero-portrait" aria-label="Portrait of Rakshitha B.">
              <div className="portrait-frame">
                <img
                  src={profileImg}
                  alt="Portrait of Rakshitha B."
                  className="portrait-img"
                />
              </div>
              <div className="portrait-caption">
                <strong>Rakshitha B.</strong>
                <span>CS Undergraduate · SIT</span>
              </div>
              <span className="portrait-motto">BUILD · LEARN · REPEAT</span>
            </aside>
          </div>

          <div className="container hero-socials">
            <div className="social-block">
              <span className="social-label">Profiles &amp; Coding Handles</span>
              <div className="social-links">
                {socialProfiles.map((profile) => (
                  <a
                    key={profile.name}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-chip"
                  >
                    <ProfileIcon kind={profile.kind} />
                    <span>{profile.name}</span>
                    <span className="chip-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* About & Interactive Developer Journey */}
        <section className="section reveal" id="about">
          <div className="container">
            <div className="section-heading-split">
              <div>
                <p className="eyebrow">01 — ABOUT &amp; JOURNEY</p>
                <h2>
                  Curious by nature.{" "}
                  <span className="serif-accent">Builder by choice.</span>
                </h2>
              </div>
              <p className="section-description">
                I&apos;m a Computer Science student passionate about software
                development and problem solving. I enjoy learning new
                technologies, building useful applications, and improving my
                skills through consistent practice.
              </p>
            </div>

            <div className="journey-grid">
              <div className="journey-tabs" role="tablist" aria-label="Developer journey chapters">
                {journeyChapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    type="button"
                    role="tab"
                    aria-selected={activeChapter.id === chapter.id}
                    className={`journey-tab ${activeChapter.id === chapter.id ? "is-active" : ""}`}
                    onClick={() => setActiveChapterId(chapter.id)}
                  >
                    <span className="journey-index">{chapter.index}</span>
                    <div>
                      <strong>{chapter.title}</strong>
                      <small>{chapter.subtitle}</small>
                    </div>
                    <span className="journey-chevron" aria-hidden="true">
                      →
                    </span>
                  </button>
                ))}
              </div>

              <div className="journey-detail" role="tabpanel">
                <div className="journey-detail-top">
                  <span className="journey-badge">
                    Focus Area {activeChapter.index} / 04
                  </span>
                </div>
                <h3>{activeChapter.title}</h3>
                <p className="journey-summary">{activeChapter.summary}</p>
                <div className="journey-tags">
                  {activeChapter.focusTags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="stats-grid">
              {stats.map((stat, idx) => (
                <article className="stat-card" key={stat.label}>
                  <div className="stat-card-top">
                    <span className="stat-icon">
                      <StatIcon kind={stat.icon} />
                    </span>
                    <span className="stat-index">0{idx + 1}</span>
                  </div>
                  <h3>
                    {stat.value}
                    {stat.suffix && <span>{stat.suffix}</span>}
                  </h3>
                  <p>{stat.label}</p>
                  <span className="stat-detail">{stat.detail}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="section reveal" id="skills">
          <div className="container">
            <div className="section-heading-split">
              <div>
                <p className="eyebrow">02 — MY TOOLKIT</p>
                <h2>
                  Skills &amp; <span className="serif-accent">Technologies.</span>
                </h2>
              </div>
              <p className="section-description">
                Technologies I&apos;m learning and using to grow as a developer—filter
                by layer or select any skill to inspect its focus.
              </p>
            </div>

            <div className="toolkit-controls">
              <div className="filter-tabs" role="tablist" aria-label="Filter skills by category">
                {skillCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === category}
                    className={`filter-tab ${activeFilter === category ? "is-active" : ""}`}
                    onClick={() => {
                      setActiveFilter(category);
                      setSelectedSkill(null);
                    }}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {selectedSkill && (
                <div className="skill-inspector" aria-live="polite">
                  <span>
                    <strong>{selectedSkill.name}</strong> · {selectedSkill.role}
                  </span>
                  <div className="skill-inspector-tags">
                    {selectedSkill.domains.map((domain) => (
                      <em key={domain}>{domain}</em>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="skills-grid">
              {filteredSkills.map((skill) => {
                const isSelected = selectedSkill?.name === skill.name;
                return (
                  <button
                    type="button"
                    className={`skill-card ${skill.name.length > 20 ? "skill-card-wide" : ""} ${isSelected ? "is-selected" : ""}`}
                    key={skill.name}
                    onClick={() => setSelectedSkill(isSelected ? null : skill)}
                    aria-pressed={isSelected}
                  >
                    <div className="skill-card-meta">
                      <span className="skill-monogram">{skill.short}</span>
                      <span className="skill-tag">{skill.category}</span>
                    </div>
                    <h3>{skill.name}</h3>
                    <span className="skill-role">{skill.role}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="section reveal" id="projects">
          <div className="container">
            <div className="section-heading-split">
              <div>
                <p className="eyebrow">03 — SELECTED WORK</p>
                <h2>
                  Things I&apos;ve <span className="serif-accent">built.</span>
                </h2>
              </div>
              <p className="section-description">
                Projects where I turn ideas into practical experiences. Click any
                card to inspect features and architecture.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <ProjectPreview type={project.previewType} name={project.name} />

                  <div className="project-body">
                    <div className="project-top">
                      <span className="project-index">{project.number} / 02</span>
                      <span className={`project-status status-${project.statusTone}`}>
                        <span className="status-dot" aria-hidden="true" />
                        {project.status}
                      </span>
                    </div>

                    <h3>{project.name}</h3>

                    <p className="project-desc">{project.description}</p>

                    <div className="project-tech" aria-label="Technologies used">
                      {project.tech.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      <button
                        type="button"
                        className="project-link project-link-inspect"
                        onClick={() => setSelectedProject(project)}
                      >
                        Inspect Architecture <span aria-hidden="true">→</span>
                      </button>

                      {project.showExternalLinks !== false && (
                        <>
                          {project.repositoryUrl ? (
                            <a
                              className="project-link project-link-secondary"
                              href={project.repositoryUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {project.repositoryLabel || "GitHub Repo"}
                              <span aria-hidden="true">↗</span>
                            </a>
                          ) : (
                            <span
                              className="project-link project-link-disabled"
                              aria-disabled="true"
                            >
                              GitHub Repo · Coming Soon
                            </span>
                          )}

                          {project.liveDemoUrl ? (
                            <a
                              className="project-link project-link-primary"
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Live Demo <span aria-hidden="true">↗</span>
                            </a>
                          ) : (
                            <span
                              className="project-link project-link-disabled"
                              aria-disabled="true"
                            >
                              Live Demo · Coming Soon
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DSA & Competitive Coding Hub */}
        <section className="section reveal" id="coding">
          <div className="container">
            <div className="section-heading-split">
              <div>
                <p className="eyebrow">04 — CONSISTENCY &amp; DSA</p>
                <h2>
                  Problem solving{" "}
                  <span className="serif-accent">in practice.</span>
                </h2>
              </div>
              <p className="section-description">
                Building strong Data Structures &amp; Algorithms fundamentals
                across competitive coding platforms.
              </p>
            </div>

            <div className="coding-hub">
              <div className="platform-list" role="tablist" aria-label="Coding platforms">
                {codingPlatforms.map((platform) => (
                  <button
                    key={platform.id}
                    type="button"
                    role="tab"
                    aria-selected={activePlatform.id === platform.id}
                    className={`platform-tab ${activePlatform.id === platform.id ? "is-active" : ""}`}
                    onClick={() => setActivePlatformId(platform.id)}
                  >
                    <span className="platform-mark">{platform.short}</span>
                    <span className="platform-info">
                      <strong>{platform.name}</strong>
                      <small>{platform.handle}</small>
                    </span>
                    <span className="platform-arrow" aria-hidden="true">
                      ›
                    </span>
                  </button>
                ))}
              </div>

              <div className="platform-panel" role="tabpanel">
                <div className="platform-panel-header">
                  <div>
                    <span className="platform-eyebrow">{activePlatform.handle}</span>
                    <h3>{activePlatform.name} Overview</h3>
                    <p>{activePlatform.focus}</p>
                  </div>

                  <a
                    className="project-link project-link-primary"
                    href={activePlatform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Profile <span aria-hidden="true">↗</span>
                  </a>
                </div>

                <div className="platform-body">
                  {activePlatformState?.status === "live" && activePlatformState.data ? (
                    <>
                      <div
                        className="progress-ring"
                        style={{
                          "--progress": `${activePlatformState.data.ringPercent}%`,
                        }}
                      >
                        <div className="progress-ring-inner">
                          <strong>{activePlatformState.data.ringLabel}</strong>
                          <small>{activePlatformState.data.ringSub}</small>
                        </div>
                      </div>

                      <div className="platform-stats-list">
                        {activePlatformState.data.rows.map((row) => (
                          <div className="platform-stat-row" key={row.label}>
                            <span>{row.label}</span>
                            <strong>{row.value}</strong>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div
                        className="progress-ring"
                        style={{
                          "--progress": activePlatform.id === "leetcode" ? "72%" : "55%",
                        }}
                      >
                        <div className="progress-ring-inner">
                          <strong>
                            {activePlatform.id === "leetcode" ? "500+" : activePlatform.short}
                          </strong>
                          <small>
                            {activePlatform.id === "leetcode" ? "solved" : "active"}
                          </small>
                        </div>
                      </div>

                      <div className="platform-stats-list">
                        <div className="platform-stat-row">
                          <span>Verified Highlight</span>
                          <strong>{activePlatform.verifiedMilestone}</strong>
                        </div>
                        <div className="platform-stat-row">
                          <span>Username / Handle</span>
                          <strong>{activePlatform.handle}</strong>
                        </div>
                        <div className="platform-stat-row">
                          <span>Core Focus</span>
                          <strong>DSA &amp; Problem Solving</strong>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <p className="platform-footnote">
                  {activePlatformState?.status === "live"
                    ? "Live public profile metrics loaded. Click View Profile to see recent submissions and activity."
                    : "Verified profile link ready. Open View Profile for live contest history and submission activity."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Clubs & Leadership Section */}
        <section className="section reveal" id="clubs">
          <div className="container">
            <div className="section-heading-split">
              <div>
                <p className="eyebrow">05 — BEYOND THE CLASSROOM</p>
                <h2>
                  Clubs &amp; <span className="serif-accent">Leadership.</span>
                </h2>
              </div>
              <p className="section-description">
                Learning, creating, and collaborating with communities through
                technology, creativity, and campus activities.
              </p>
            </div>

            <div className="clubs-grid">
              {clubs.map((club) => (
                <article className="club-card" key={club.number}>
                  <div className="club-top">
                    <div className="club-identity">
                      <div className="club-icon" aria-hidden="true">
                        {club.name.charAt(0)}
                      </div>
                      <div>
                        <h3>{club.name}</h3>
                        <p className="club-category">{club.category}</p>
                      </div>
                    </div>

                    <span className="club-role">{club.role}</span>
                  </div>

                  <p className="club-description">{club.description}</p>

                  <div className="club-divider" />

                  <h4>Involvement</h4>

                  <ul className="club-responsibilities">
                    {club.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="club-tags">
                    {club.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Studio */}
        <section className="section reveal" id="contact">
          <div className="container">
            <div className="section-heading-split">
              <div>
                <p className="eyebrow">06 — GET IN TOUCH</p>
                <h2>
                  Let&apos;s build something{" "}
                  <span className="serif-accent">meaningful.</span>
                </h2>
              </div>
              <p className="section-description">
                Open to learning, collaborating, and exploring exciting
                opportunities with fellow developers.
              </p>
            </div>

            <div className="contact-studio">
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-header">
                  <h3>Send a direct message</h3>
                  <span>Opens your email client pre-filled</span>
                </div>

                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Alex Rivera"
                  value={contactForm.name}
                  onChange={handleFormChange}
                  required
                />

                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={contactForm.email}
                  onChange={handleFormChange}
                  required
                />

                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  placeholder="Tell me about a project, opportunity, or idea..."
                  value={contactForm.message}
                  onChange={handleFormChange}
                  required
                />

                <button type="submit" className="button primary form-submit">
                  {formSent ? "Opening Email Draft ✓" : "Send Message ↗"}
                </button>
              </form>

              <aside className="contact-card">
                <h3>Direct channels</h3>
                <p className="contact-card-intro">
                  Prefer reaching out directly? Copy my email or connect via LinkedIn and GitHub.
                </p>

                <div className="contact-list">
                  <div className="contact-item">
                    <span className="contact-icon" aria-hidden="true">✉</span>
                    <div className="contact-item-text">
                      <small>Email</small>
                      <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>
                    </div>
                    <button
                      type="button"
                      className="copy-pill"
                      onClick={handleCopyEmail}
                    >
                      {copiedEmail ? "Copied ✓" : "Copy"}
                    </button>
                  </div>

                  <a
                    className="contact-item contact-item-link"
                    href="https://www.linkedin.com/in/rakshitha-b-21oct2006/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-icon" aria-hidden="true">in</span>
                    <div className="contact-item-text">
                      <small>LinkedIn</small>
                      <strong>Connect on LinkedIn</strong>
                    </div>
                    <span className="contact-arrow" aria-hidden="true">↗</span>
                  </a>

                  <a
                    className="contact-item contact-item-link"
                    href="https://github.com/Rakshitha-B21"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-icon" aria-hidden="true">GH</span>
                    <div className="contact-item-text">
                      <small>GitHub</small>
                      <strong>github.com/Rakshitha-B21</strong>
                    </div>
                    <span className="contact-arrow" aria-hidden="true">↗</span>
                  </a>
                </div>

                <div className="focus-summary">
                  <span className="focus-dot" aria-hidden="true" />
                  <div>
                    <strong>Interests</strong>
                    <p>{interestAreas.join(" · ")}</p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-left">
            <span className="logo-mark">
              RB<span className="logo-dot">.</span>
            </span>
            <span className="footer-copy">
              © {new Date().getFullYear()} Rakshitha B. · Built with React
            </span>
          </div>

          <div className="footer-right">
            <span className="footer-hint">
              Press <kbd>T</kbd> to switch theme
            </span>
            <a className="back-to-top" href="#home">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Project Deep-Dive Modal */}
      {selectedProject && (
        <div
          className="modal-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <article
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              ×
            </button>

            <div className="modal-preview-wrap">
              <ProjectPreview
                type={selectedProject.previewType}
                name={selectedProject.name}
              />
              <div className="modal-meta-box">
                <span className="modal-cat">{selectedProject.category}</span>
                <span className={`project-status status-${selectedProject.statusTone}`}>
                  <span className="status-dot" aria-hidden="true" />
                  {selectedProject.status}
                </span>
              </div>
            </div>

            <div className="modal-content">
              <p className="eyebrow">PROJECT {selectedProject.number} · DEEP DIVE</p>
              <h2 id="project-modal-title">{selectedProject.name}</h2>
              <p className="modal-desc">{selectedProject.details}</p>

              <h3>Key Highlights</h3>
              <ul className="modal-list">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3>Architecture Flow</h3>
              <div className="modal-arch">{selectedProject.architecture}</div>

              <h3>Tech Stack</h3>
              <div className="project-tech">
                {selectedProject.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              {selectedProject.showExternalLinks !== false && (
                <div className="modal-actions">
                  {selectedProject.repositoryUrl ? (
                    <a
                      className="project-link project-link-secondary"
                      href={selectedProject.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {selectedProject.repositoryLabel || "GitHub Repo"} ↗
                    </a>
                  ) : (
                    <span className="project-link project-link-disabled" aria-disabled="true">
                      GitHub Repository · Coming Soon
                    </span>
                  )}

                  {selectedProject.liveDemoUrl ? (
                    <a
                      className="project-link project-link-primary"
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo ↗
                    </a>
                  ) : (
                    <span className="project-link project-link-disabled" aria-disabled="true">
                      Live Demo · Coming Soon
                    </span>
                  )}
                </div>
              )}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}

export default App;
