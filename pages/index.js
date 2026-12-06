import DefaultLayout from "../layouts";
import Hero from "../components/Hero/Hero";
import Apps from "../components/Apps/Apps";
import ClientWork from "../components/ClientWork/ClientWork";
import Stack from "../components/Stack/Stack";
import Contact from "../components/Contact/Contact";
import { apps, clients, stack, links } from "../lib/site";

export default function Home() {
  return (
    <DefaultLayout intro>
      <Hero />
      <Apps items={apps} />
      <ClientWork items={clients} />
      <Stack items={stack} />
      <Contact links={links} />
    </DefaultLayout>
  );
}
