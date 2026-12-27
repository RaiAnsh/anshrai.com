export const site = {
  url: "https://anshrai.com",
  name: "Ansh Rai",
  email: "anshr792@gmail.com",
  linkedin: "https://www.linkedin.com/in/raiansh",
  github: "https://github.com/RaiAnsh",
  resume: "/Ansh-Rai-Resume.pdf",
  title: "Ansh Rai | Cybersecurity compliance and IT project coordination",
  description:
    "Computer Science student at Toronto Metropolitan University and IT Operations Intern in healthcare. Case files on cybersecurity compliance and IT project coordination. Security+ in progress.",
};

export const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: site.resume, label: "Resume" },
  { href: "/#contact", label: "Contact" },
];

export const jobs = [
  {
    org: "Alpha Healthcare",
    role: "IT Operations Intern",
    dates: "December 2026 to present",
    place: "North York, ON",
    lead: "IT operations in a regulated healthcare environment, where privacy rules shape the work.",
    groups: [
      {
        title: "Privacy and compliance",
        items: [
          "Write technical documentation, incident reports and knowledge base articles that follow healthcare data privacy principles.",
          "Ran a mock user access audit to find excessive permissions, inactive accounts and access that needed fixing.",
          "Applied identity checks, authorization steps and least privilege in simulated account management scenarios.",
          "Investigated simulated incidents, including phishing, suspicious sign-ins and unauthorized access, following documentation and escalation procedures.",
        ],
      },
      {
        title: "Projects and operations",
        items: [
          "Support an enterprise infrastructure migration, coordinating with healthcare providers and outside vendors to keep systems secure and running.",
          "Check vendor configurations and IPv4 addressing for network access controls, IP whitelisting and secure connections.",
          "Built a printer replacement plan for four locations, covering schedules, issue tracking and milestones.",
          "Work with the IT Project Manager and IT Support Manager on stakeholder communication and requirements.",
          "Completed Tier 1 and Tier 2 support exercises: account lockouts, MFA, Outlook, printers, VPN and network problems.",
        ],
      },
    ],
  },
  {
    org: "TakeOrders",
    href: "https://takeorders.ca",
    role: "Founder and Product Lead",
    dates: "November 2026 to present",
    place: "Toronto, ON",
    lead: "An AI-powered ordering platform for restaurants, led from planning to deployment.",
    groups: [
      {
        items: [
          "Set up risk controls, data validation, secure sign-in and automated monitoring.",
          "Built a quality assurance process with 279 automated tests.",
          "Automated order management, payment processing and connections to other systems.",
          "Also handle market research, pricing, business development and preparing the commercial pilot.",
        ],
      },
    ],
  },
  {
    org: "arweb",
    href: "https://arwebsolutions.ca",
    role: "Founder and Full Stack Developer",
    dates: "2024 to present",
    place: "Toronto, ON",
    lead: "A web studio that has delivered 15+ websites and web apps without missing a client deadline.",
    groups: [
      {
        items: [
          "Requirements and planning: scope each project with the client and manage changes as they come up.",
          "Delivery: take each project from scoping to launch and support. Clients include MAP Canada, RL Contracting and UTBC.",
          "Client communication: main contact for every client, explaining technical issues in plain language.",
          "Access control: staff sign-in, roles and an audit log in the systems that need them.",
          "Incidents: resolve live problems with DNS, domains, hosting and deployments.",
          "RL Contracting reported a 65% increase in leads after its new site launched.",
        ],
      },
    ],
  },
];

export const skills = [
  {
    title: "Compliance and risk",
    items: [
      "Access control and least privilege",
      "User access audits",
      "Identity verification and MFA",
      "Incident documentation and escalation",
      "Phishing and suspicious sign-in triage",
      "Healthcare data privacy practices",
      "Risk controls",
    ],
  },
  {
    title: "Project coordination",
    items: [
      "Requirements gathering",
      "Project planning",
      "Stakeholder communication",
      "Vendor coordination",
      "Technical documentation",
      "Jira (coursework)",
      "Excel",
    ],
  },
  {
    title: "Technical",
    items: [
      "Tier 1 and 2 support",
      "Microsoft 365 and Outlook",
      "Active Directory fundamentals",
      "VPN, IPv4 and network troubleshooting",
      "DNS and web hosting",
      "Python, SQL and TypeScript",
      "Next.js, Supabase, Stripe and Git",
      "AI-assisted development (Claude Code)",
    ],
  },
];

export const coursework = [
  "Computer Security",
  "Software Project Management",
  "Database Systems",
  "Software Engineering I",
  "Artificial Intelligence I",
];
