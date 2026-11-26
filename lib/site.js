// All of the site's copy and links live here, so updating content never
// means touching layout code.

export const site = {
  name: "Hrak Torousian",
  email: "hello@hrak.dev",
  resume: "/Resume.docx",
};

// Leave `value` as null to hide the whole stats row until real numbers
// are filled in. Example: { value: 6, suffix: "+", label: "Years of Experience" }
export const stats = [
  { value: null, suffix: "+", label: "Years of Experience" },
  { value: null, suffix: "+", label: "Projects Shipped" },
  { value: null, suffix: "", label: "Fun stat" },
];

export const projects = [
  {
    title: "Tillamook",
    type: "Website",
    href: null,
    image: "/projects/tillamook.jpg",
    alt: "Tillamook.com homepage redesign",
    description:
      "Redesign of Tillamook.com. Built reusable Storybook components for the wider dev team, worked across the commerce stack, and improved SEO and accessibility.",
  },
  {
    title: "Toyota",
    type: "Web App",
    href: null,
    image: "/projects/toyota.jpg",
    alt: "Toyota panorama vehicle experience",
    description:
      "A panorama web experience showcasing Toyota’s latest model. I built the interactive overlay info displays layered over the scene.",
  },
  {
    title: "Grand + Nash",
    type: "Website",
    href: null,
    image: "/projects/grand-nash.jpg",
    alt: "Grand + Nash real estate website",
    description:
      "One of my first major agency builds: a ground-up site for a real estate business, made in an agile team alongside designers.",
  },
];

export const links = [
  { label: "Email", href: `mailto:${site.email}`, icon: "email" },
  { label: "GitHub", href: "https://github.com/hrakt/", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hrakt/", icon: "linkedin" },
  { label: "Dribbble", href: "https://dribbble.com/hrakt", icon: "dribbble" },
  { label: "Résumé", href: site.resume, icon: "resume" },
  { label: "Blog", href: "/blog", icon: "blog" },
];
