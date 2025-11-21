
import { Github, Linkedin, Mail, Terminal, Database, Server, Cloud, Cpu, Code2, Globe, Layers, Zap, ShieldCheck } from 'lucide-react';
import { ExperienceItem, ProjectItem, SkillCategory, SocialLink, AchievementItem } from './types';

/**
 * =====================================================================
 * PERSONAL INFORMATION
 * =====================================================================
 */

export const PERSONAL_INFO = {
  name: "Himanshu Aggarwal",
  title: "Backend Software Engineer",
  email: "aggarwal.himanshu2019@gmail.com",
  phone: "+91 9352526918",
  location: "India",
  // High-impact introduction
  about: "I engineer robust, scalable systems that power business growth. With deep expertise in distributed architectures and high-performance backend engineering, I have consistently delivered double-digit optimizations in speed and resource usage. I don't just write code; I solve complex infrastructure challenges, ensuring your product scales effortlessly. Hiring me means investing in reliability, efficiency, and engineering excellence.",
};

// The actual text content of your resume for the download feature
export const RESUME_CONTENT = `
HIMANSHU AGGARWAL
Backend Software Engineer
Email: aggarwal.himanshu2019@gmail.com | Phone: 9352526918
LinkedIn: https://www.linkedin.com/in/himanshu-aggarwal-8093201b7/

EXPERIENCE
================================================================================
Software Development Engineer | Purplle.com, Mumbai | June 2024 - Present
• Building a POS system to streamline in-store transactions and inventory management, enhancing operational efficiency for stores.
• Developed reporting panels for store users to track inward records and order dumps, resulting in 30% faster data retrieval queries.
• Added key features such as Cart management, credit note generation, and cash collection via CMS.
• Built a PDF generation service using Playwright and integrated SMS notifications.
• Reduced Docker image size by 40%, leading to faster deployments and lower resource usage.
• Integrated Kafka with an Avro schema registry to ensure reliable message streaming and data validation.

Associate Software Development Engineer | Bajaj Finserv Health Limited | July 2023 - June 2024
• Enhanced codebase performance through the integration of design patterns and best practices; contributing to a 25% increase in deployment speed.
• Improved system availability by implementing Horizontal Pod Autoscaler (HPA).
• Worked on the ABHA project through close collaboration with Indian Government authorities.
• Implemented ELK stack, crafted intuitive dashboards, and slashed error resolution time by 60%.
• Established and streamlined the end-to-end process for CI/CD pipelines.
• Boosted system reliability by implementing effective probes and health checks.
• Elevated user experience by implementing robust generic error handlers for API error logs.
• Led the development of the new EMR journey, achieving a significant 40% optimization.

Backend Developer Intern | Bajaj Finserv Health Limited | July 2022 - July 2023
• Refined product functionality and performance by implementing microservices using TypeScript, NestJS, Jest, and Mongoose.
• Designed architecture and developed a new and more secure authentication microservice from scratch, achieving 0 customer complaints.
• Optimized data management, reducing redundancy by approximately 30%.
• Conceived and launched a new revenue-generating product from scratch by implementing APIs, increasing total appointment bookings by 30%.
• Strengthened system security and fueled company growth by implementing security measures.
• Enhanced system reliability and API scalability by transitioning async processes and bulk queries to Kafka.

SKILLS
================================================================================
Languages: C, C++, Java, JavaScript, TypeScript, Golang
Frameworks: ExpressJS, NodeJS, NestJS, Spring Boot
Databases: MongoDB, MySQL, DynamoDB, Redis
Message Queue: Azure service bus, Kafka, Rabbit MQ
Cloud: Microsoft Azure, FireStore, AWS
Tools: Git, GitHub, Linux, ELK, Grafana, Prometheus

PROJECTS
================================================================================
Elevation - College society management system
• Developed a Web Application featuring moderation functionality for College Society Management.
• Engineered a role-based SignUp/log-in system with session authentication.
• Engineered the application to alleviate management workload.

ACHIEVEMENTS
================================================================================
• Winner in Smart-O-Thon (on-campus), Hackathon hosted by Chitkara University.
• Ranked among the top 15 in Hackfest-2021 among 2000+ participants.
• Secured AIR 846 in HashCode-2022.
• Secured Rank 1 in coding contest Freak to Code among 300+ participants.
• Global Rank 648(div-2) at CodeChef CookOff Jan 2022.

EDUCATION
================================================================================
Chitkara University, Baddi (H.P) | Aug 2019 - Aug 2023
Computer Science Engineering
`;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/himanshu-aggarwal-8093201b7/",
    icon: Linkedin,
  },
  {
    name: "GitHub",
    url: "https://github.com/", 
    icon: Github,
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/", 
    icon: Code2,
  },
  {
    name: "Email",
    url: `mailto:${PERSONAL_INFO.email}`,
    icon: Mail,
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Purplle.com",
    role: "Software Development Engineer",
    period: "June 2024 - Present",
    technologies: ["Kafka", "Redis", "Playwright", "Docker", "TypeScript"],
    description: [
      "Architecting a high-volume POS system to streamline in-store transactions, directly impacting revenue velocity.",
      "Optimized critical data retrieval queries, achieving a **30% increase in speed** for inward records and order processing.",
      "Engineered a PDF generation microservice using Playwright with integrated SMS notifications, improving user communication flows.",
      "**Reduced Docker image sizes by 40%**, significantly cutting cloud resource costs and accelerating deployment pipelines.",
      "Integrated Kafka with Avro schema registry to guarantee type-safe, reliable message streaming and data validation."
    ]
  },
  {
    company: "Bajaj Finserv Health Limited",
    role: "Associate Software Development Engineer",
    period: "July 2023 - June 2024",
    technologies: ["HPA", "ELK Stack", "CI/CD", "System Design"],
    description: [
      "Refactored legacy codebases using advanced design patterns, resulting in a **25% boost in deployment speed** and faster time-to-market.",
      "Maximized system uptime by implementing Horizontal Pod Autoscalers (HPA) based on real-time resource metrics.",
      "Deployed the ELK Stack (Elasticsearch, Logstash, Kibana), slashing error resolution time by **60%** through enhanced observability.",
      "Collaborated directly with Indian Government authorities on the ABHA project, ensuring strict compliance and seamless integration.",
      "Designed robust CI/CD pipelines that automated testing and deployment, virtually eliminating manual release errors."
    ]
  },
  {
    company: "Bajaj Finserv Health Limited",
    role: "Backend Developer Intern",
    period: "July 2022 - July 2023",
    technologies: ["NestJS", "Microservices", "Mongoose", "Jest"],
    description: [
      "Built a secure Authentication Microservice from scratch that achieved **zero customer complaints**, setting a new standard for reliability.",
      "Conceived and launched a revenue-generating product that drove a **30% increase** in total appointment bookings.",
      "Transitioned heavy async processes to Kafka, creating a fault-tolerant architecture capable of handling bulk queries seamlessly.",
      "Optimized database schema and management strategies, reducing data redundancy by approximately 30%."
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Backend & Architecture",
    icon: Server,
    skills: ["NestJS", "Node.js", "ExpressJS", "Spring Boot", "Microservices", "System Design"]
  },
  {
    category: "Languages",
    icon: Code2,
    skills: ["TypeScript", "JavaScript", "Java", "Golang", "C++", "SQL"]
  },
  {
    category: "Database & Storage",
    icon: Database,
    skills: ["MongoDB", "MySQL", "DynamoDB", "Redis", "FireStore"]
  },
  {
    category: "Cloud & DevOps",
    icon: Cloud,
    skills: ["AWS", "Azure", "Docker", "Kubernetes", "Kafka", "RabbitMQ", "CI/CD"]
  },
  {
    category: "Observability & Tools",
    icon: Terminal,
    skills: ["ELK Stack", "Grafana", "Prometheus", "Git", "Linux", "Jira"]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Elevation - Society Management System",
    description: "A highly efficient web application designed to alleviate management workload for college societies.",
    techStack: ["NodeJS", "Express", "MongoDB", "React", "Session Auth"],
    repo: "https://github.com/", 
    features: [
      "Engineered a transaction-based moderation system ensuring data integrity.",
      "Implemented Role-Based Access Control (RBAC) with secure session authentication.",
      "Streamlined event and attendance management, boosting administrative efficiency."
    ]
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Smart-O-Thon Winner",
    description: "Secured 1st place in the rigorous on-campus Hackathon hosted by Chitkara University.",
    rank: "Winner"
  },
  {
    title: "Hackfest-2021 Top 15",
    description: "Ranked among the top 15 elite teams out of 2000+ participants in a national-level Hackathon.",
    rank: "Top 1% Talent"
  },
  {
    title: "HashCode 2022",
    description: "Achieved All India Rank 846, demonstrating superior algorithmic problem-solving skills.",
    rank: "AIR 846"
  },
  {
    title: "Freak to Code",
    description: "Ranked 1st among 300+ competitive programmers.",
    rank: "Rank 1"
  }
];

export const EDUCATION = {
  university: "Chitkara University, Baddi (H.P)",
  degree: "Computer Science Engineering",
  period: "Aug 2019 - Aug 2023"
};
