import DefaultLayout from "../layouts";
import { AboutIntro, Experience, Education, Skills } from "../components/About/About";
import { about } from "../lib/resume";

export default function AboutPage() {
  return (
    <DefaultLayout title="About" description={about.intro}>
      <AboutIntro />
      <Experience />
      <Education />
      <Skills />
    </DefaultLayout>
  );
}
