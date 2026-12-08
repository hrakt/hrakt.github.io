// All of the site's copy and links live here, so updating content never
// means touching layout code.

export const site = {
  name: "Hrak Torousian",
  email: "hello@hrak.dev",
  resume: "/Resume.pdf",
  // Name the file is saved under when downloaded, on every résumé link.
  resumeFilename: "Hrak_Torousian_Resume.pdf",
  tagline: "I build websites for brands, and small apps for myself.",
};

// Titles that slide past under the name in the hero. 3 to 5 short ones read best.
export const roles = [
  "Full-stack developer",
  "Front-end developer",
  "App maker",
  "Website builder",
];

// Things made on my own. `icon` is an image path; null shows a placeholder tile.
export const apps = [
  {
    name: "ClaudeNotify",
    description: "A macOS menu bar app that tells you when Claude Code wants you.",
    href: "https://github.com/hrakt/ClaudeNotify",
    icon: "/apps/claude-notify.svg",
  },
];

export const clients = [
  {
    title: "Tillamook",
    type: "Website redesign",
    image: "/projects/tillamook.jpg",
    alt: "Tillamook.com homepage",
    description: "Storybook components, commerce, SEO and accessibility.",
  },
  {
    title: "Toyota",
    type: "Web app",
    image: "/projects/toyota.jpg",
    alt: "Toyota Mirai panorama experience",
    description: "Interactive overlays for a panorama of the new Mirai.",
  },
  {
    title: "Grand + Nash",
    type: "Website",
    image: "/projects/grand-nash.jpg",
    alt: "Grand + Nash real estate website",
    description: "A ground-up real estate site, built alongside designers.",
  },
];

export const stack = [
  "React",
  "Next.js",
  "Node.js",
  "JavaScript",
  "HTML",
  "Sass",
  "Storybook",
  "Contentful",
  "Vercel",
];

export const links = [
  { label: "Email", sub: site.email, href: `mailto:${site.email}`, icon: "email" },
  { label: "GitHub", sub: "hrakt", href: "https://github.com/hrakt/", icon: "github" },
  { label: "LinkedIn", sub: "hrakt", href: "https://www.linkedin.com/in/hrakt/", icon: "linkedin" },
  { label: "Dribbble", sub: "hrakt", href: "https://dribbble.com/hrakt", icon: "dribbble" },
  { label: "Résumé", sub: "Download PDF", href: site.resume, icon: "resume" },
  { label: "Writing", sub: "Blog", href: "/blog", icon: "blog" },
];
