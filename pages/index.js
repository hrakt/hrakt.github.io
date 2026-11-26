import DefaultLayout from "../layouts";
import Hero from "../components/Hero/Hero";
import Stats from "../components/Stats/Stats";
import Projects from "../components/Projects/Projects";
import Contact from "../components/Contact/Contact";
import { stats, projects, links } from "../lib/site";

export default function Home() {
  return (
    <DefaultLayout>
      <Hero />
      <Stats items={stats} />
      <Projects items={projects} />
      <Contact links={links} />
    </DefaultLayout>
  );
}
