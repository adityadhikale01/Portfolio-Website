/**
 * Centralized Developer Profile Configuration
 * Replace placeholder details below with your real information.
 */
export const profileConfig = {
  // Identity & Monogram
  name: "Alex Rivera",
  monogram: "AR",
  roleTitle: "Full-Stack Developer",
  shortBio: "Building digital experiences with code and curiosity.",
  
  // Status indicator
  availability: {
    isAvailable: true,
    statusText: "Available for roles & collaborations",
    location: "Bengaluru, India / Remote"
  },

  // Point-Wise Core Profile & Expertise (Personal Touch)
  aboutPoints: [
    {
      label: "Engineering Mindset",
      point: "I write clean, modular code with a strong emphasis on maintainability, type safety, and predictable state flow."
    },
    {
      label: "Full-Stack Breadth",
      point: "Hands-on experience delivering end-to-end applications from database schemas and Express REST APIs to accessible React frontends."
    },
    {
      label: "Systems & Algorithms",
      point: "Solid foundation in C/C++, operating systems, and algorithmic problem-solving developed through competitive coding and coursework."
    },
    {
      label: "Applied Machine Learning",
      point: "Practical background implementing PyTorch neural networks for medical imaging segmentation and integrating AI microservices with web clients."
    },
    {
      label: "Code Craft & Tooling",
      point: "Obsessive about developer experience, automated testing suites, automated CI/CD checks, and zero-compromise performance."
    }
  ],

  // Specific Expertise Pillars (Structured Showcase)
  expertisePillars: [
    {
      title: "Full-Stack Web Architecture",
      skills: ["React", "Node.js", "Express", "REST APIs", "Vite", "Tailwind CSS"],
      highlights: [
        "Architecting decoupled, production-ready client/server applications",
        "Implementing secure authentication (JWT, bcrypt) and input sanitization",
        "Designing responsive layouts with fluid typography and accessible UX"
      ]
    },
    {
      title: "Database Modeling & Backend Resilience",
      skills: ["MongoDB", "Mongoose", "SQL", "Indexing", "Rate Limiting"],
      highlights: [
        "Schema design with strict validation rules and referential integrity",
        "Building resilient APIs with automated fallback stores and graceful error handling",
        "Query optimization and indexing for predictable sub-100ms response times"
      ]
    },
    {
      title: "Machine Learning & Scientific Computing",
      skills: ["Python", "PyTorch", "NumPy", "OpenCV", "Classification"],
      highlights: [
        "Developing convolutional architectures (U-Net, ResNet) for semantic segmentation",
        "Data augmentation, loss function tuning (Dice + Focal loss), and model evaluation",
        "Serving inference pipelines via lightweight microservices"
      ]
    },
    {
      title: "Systems Programming & Engineering Standards",
      skills: ["C", "C++", "Git", "Docker", "Linux / Bash", "Jest"],
      highlights: [
        "Memory management, pointer manipulation, and cache-conscious data structures",
        "Rigorous Git branching, pull request reviews, and semantic commit history",
        "Containerizing applications with Docker for reproducible development"
      ]
    }
  ],

  // Personal Engineering Philosophy (Direct, punchy points)
  personalPhilosophy: [
    "Code is read 10x more often than written; I optimize for readability and architectural clarity.",
    "Fail gracefully: Every system boundary must have strict input validation, timeouts, and fallback resilience.",
    "Performance is a feature: Zero-layout-shift UIs, optimized bundle chunks, and lean dependencies.",
    "Never stop investigating what happens beneath the abstraction layer."
  ],

  // Terminal Hero Content
  terminal: {
    command1: "$ whoami",
    output1: "Developer · Problem Solver · ML Enthusiast",
    command2: "$ status",
    statusReady: "Building useful things with code.",
    headline: "Building digital experiences with code and curiosity."
  },

  // Social & Professional Links
  socialLinks: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    email: "alex.rivera.developer@example.com",
    twitter: "https://twitter.com"
  },

  // Education Timeline (Point-wise format)
  education: [
    {
      institution: "State University of Technology",
      degree: "Bachelor of Technology in Computer Science & Engineering",
      period: "2021 — 2025",
      points: [
        "Core computing foundation: Data Structures, Operating Systems, DBMS, Networks, and Machine Learning",
        "Elected Technical Lead for the Department Open Source Club",
        "Conducted student peer workshops on Git workflows, REST API design, and web architecture",
        "Completed senior capstone on neural network MRI lesion detection"
      ]
    }
  ],

  // Experience & Project Work History (Point-wise format)
  experience: [
    {
      role: "Software Engineering Intern",
      organization: "NovaTech Solutions",
      type: "Internship",
      period: "Jun 2024 — Aug 2024",
      location: "Hybrid",
      points: [
        "Engineered reusable React dashboard components reducing page load duration by 20%",
        "Integrated Express REST endpoints with automated unit and integration tests using Jest",
        "Collaborated in bi-weekly agile sprints with cross-functional engineers and product designers"
      ]
    },
    {
      role: "Undergraduate Research Assistant",
      organization: "Vision & Intelligence Systems Lab",
      type: "Academic Research",
      period: "Jan 2024 — May 2024",
      location: "On-campus",
      points: [
        "Curated and preprocessed multi-class MRI scan sequences for deep segmentation benchmarks",
        "Implemented training loops comparing U-Net and ResNet backbone architectures in PyTorch",
        "Documented experimental validation curves and Grad-CAM explainability heatmaps for faculty review"
      ]
    },
    {
      role: "Open Source Contributor & Maintainer",
      organization: "Community Open Source Projects",
      type: "Personal / Open Source",
      period: "2023 — Present",
      location: "Remote",
      points: [
        "Authored interactive algorithm visualization tools used by 500+ student developers",
        "Contributed bug fixes, type definitions, and documentation improvements to modern JavaScript tooling"
      ]
    }
  ]
};

export default profileConfig;
