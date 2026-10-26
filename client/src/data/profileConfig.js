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
  extendedBio: "I am an intermediate-level developer passionate about crafting robust full-stack applications, distributed backend services, and interactive user interfaces. With an emphasis on clean architecture, performance, and cyber-minimalist design, I bridge complex logic with intuitive web experiences.",
  
  // Status indicator
  availability: {
    isAvailable: true,
    statusText: "Available for roles & collaborations",
    location: "Bengaluru, India / Remote"
  },

  // Terminal Hero Boot Sequence Content
  terminal: {
    command1: "$ whoami",
    output1: "Developer | Problem Solver | ML Enthusiast",
    command2: "$ loading portfolio...",
    statusReady: "$ status: ready",
    headline: "Building digital experiences with code and curiosity.",
    tagline: "Exploring full-stack systems, machine learning pipelines, and performant web architecture."
  },

  // Social & Professional Links
  socialLinks: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    email: "alex.rivera.developer@example.com",
    twitter: "https://twitter.com"
  },

  // Education Timeline
  education: [
    {
      institution: "State University of Technology",
      degree: "Bachelor of Technology in Computer Science & Engineering",
      period: "2021 — 2025",
      description: "Focused on core computing fundamentals including Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, and Machine Learning.",
      highlights: [
        "Core Coursework: Distributed Systems, Web Architectures, Database Internals",
        "Elected Technical Lead for Department Open Source Club",
        "Conducted student peer-workshops on Git workflows and REST API design"
      ]
    }
  ],

  // Experience & Project Work History
  experience: [
    {
      role: "Software Engineering Intern",
      organization: "NovaTech Solutions",
      type: "Internship", // Clearly indicates formal work vs project
      period: "Jun 2024 — Aug 2024",
      location: "Hybrid",
      description: "Contributed to internal developer tooling and frontend components for cloud deployment monitoring.",
      achievements: [
        "Built reusable React dashboard components reducing dashboard page load times by 20%",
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
      description: "Assisted faculty research on medical image semantic segmentation using PyTorch deep neural networks.",
      achievements: [
        "Curated and preprocessed multi-class MRI scan datasets for segmentation benchmarks",
        "Implemented training pipelines comparing U-Net and ResNet backbone architectures",
        "Documented experimental findings and model loss curves for faculty review"
      ]
    },
    {
      role: "Open Source Contributor & Maintainer",
      organization: "Community Open Source Projects",
      type: "Personal / Open Source",
      period: "2023 — Present",
      location: "Remote",
      description: "Actively maintaining developer utilities, algorithm visualizers, and contributing bug fixes to open source libraries.",
      achievements: [
        "Authored interactive algorithm visualization tools used by student developers",
        "Contributed bug fixes and documentation improvements to modern JavaScript tooling"
      ]
    }
  ],

  // Technical Interests & Focus Areas
  technicalInterests: [
    {
      title: "Distributed Systems & Scalability",
      description: "Exploring consensus algorithms, fault-tolerant replication, event-driven architectures, and cache coherence strategies."
    },
    {
      title: "Full-Stack Web Engineering",
      description: "Designing end-to-end web applications with modular component design, type-safe API contracts, and high accessibility standards."
    },
    {
      title: "Machine Learning Engineering",
      description: "Investigating deep learning model deployment, inference optimization, vector search, and integrating AI microservices with web clients."
    },
    {
      title: "Developer Experience & Tooling",
      description: "Creating CLI tools, clean automated CI/CD pipelines, and intuitive interfaces that reduce friction in software engineering workflows."
    }
  ],

  // Career Goals
  careerGoals: {
    summary: "As an intermediate-level developer, my objective is to join a forward-thinking engineering team where I can contribute to mission-critical distributed systems, build impactful web experiences, and continually sharpen my software architecture and systems engineering expertise.",
    milestones: [
      "Master production deployment architectures using Kubernetes and Infrastructure as Code",
      "Deepen expertise in high-throughput event streaming systems (Kafka / RabbitMQ)",
      "Contribute continuously to tier-one open source repositories"
    ]
  }
};
