// Résumé content for the About page, from Hrak_Torousian_2026_Nov.pdf.
// The phone number is deliberately left out of the web version.

export const about = {
  intro:
    "I’m Hrak, a full‑stack software engineer in Pasadena with 7 years of experience building web applications in React, TypeScript, C# and .NET.",
  more:
    "I’ve worked across enterprise software and e‑commerce, from agency builds for brands like Toyota and Tillamook to high‑traffic Shopify Plus storefronts. Lately I also build small apps of my own.",
  portrait: "/Portrait.jpg",
};

export const experience = [
  {
    when: "Feb 2026 – Now",
    title: "Software Engineer",
    org: "Monkeyjump Labs",
    points: [
      "Build client-facing features with React, TypeScript, C#, .NET and Umbraco, across frontend and backend.",
      "Build and update APIs, permission checks and authorization logic with .NET and Marten.",
      "Integrated SignalR (WebSockets) for real-time updates between frontend and backend.",
    ],
  },
  {
    when: "Sep 2022 – Dec 2025",
    title: "UI Software Engineer",
    org: "Windsor Fashions, Santa Fe Springs",
    points: [
      "Built and maintained features for a high-traffic Shopify Plus storefront in React, TypeScript and Liquid.",
      "Cut Interaction to Next Paint (INP) by about 66% through JavaScript and rendering optimizations.",
      "Built quick-shop, cart add-ons, waitlists and product listing improvements.",
    ],
  },
  {
    when: "May 2022 – Aug 2022",
    title: "Full Stack Engineer",
    org: "Ruggable, Gardena",
    points: [
      "Defined improvements to infrastructure, performance and UX in React, Next.js, Node.js and Postgres.",
      "Delivered React components through Storybook.",
    ],
  },
  {
    when: "Jun 2021 – May 2022",
    title: "Front End Engineer",
    org: "Levity Ecommerce / Ruggable",
    points: [
      "Developed and maintained Levity’s Shopify Plus storefront with React components.",
      "Helped launch sales through the year that grew company sales by over 30%.",
    ],
  },
  {
    when: "Aug 2019 – Dec 2020",
    title: "Developer",
    org: "HAUS, Los Angeles",
    points: [
      "Built production web apps for client projects with React, Next.js, Framer Motion and Three.js.",
      "Worked closely with designers and engineers.",
    ],
  },
];

export const education = [
  {
    when: "Mar 2019 – May 2019",
    title: "Software Engineering Immersive",
    org: "General Assembly, Los Angeles",
  },
  {
    when: "Feb 2018 – Jun 2019",
    title: "Math and Computer Science",
    org: "Pasadena City College, 3.8 GPA in computer science coursework",
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "C#", "HTML", "CSS", "SQL"] },
  { group: "Frameworks", items: ["React", "Next.js", ".NET", "Node.js", "NestJS", "React Native", "Expo"] },
  { group: "Data & APIs", items: ["REST", "SignalR", "PostgreSQL", "Marten"] },
  { group: "Platforms", items: ["Shopify Plus", "Liquid", "Umbraco"] },
  { group: "Tooling", items: ["Azure DevOps", "CI/CD", "Docker", "Git", "Playwright", "Jest"] },
  { group: "AI", items: ["Claude Code", "AI-assisted development", "LLM integration"] },
];
