import type { Metadata } from "next";
import {
  getAchievements,
  getAwards,
  getConfig,
  getExperience,
  getNews,
  getProjects,
  getQualifications,
  getResearchAreas,
  getService,
  getTeaching,
} from "@/lib/content";
import { getSelectedPublications } from "@/lib/publications";
import { Achievements } from "@/components/sections/Achievements";
import { Awards } from "@/components/sections/Awards";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { News } from "@/components/sections/News";
import { Projects } from "@/components/sections/Projects";
import { Qualifications } from "@/components/sections/Qualifications";
import { Research } from "@/components/sections/Research";
import { SelectedPublications } from "@/components/sections/SelectedPublications";
import { Service } from "@/components/sections/Service";
import { Teaching } from "@/components/sections/Teaching";

export const metadata: Metadata = {
  title: "Home",
};

export default function HomePage() {
  const config = getConfig();
  const research = getResearchAreas();
  const selected = getSelectedPublications();
  const projects = getProjects();
  const qualifications = getQualifications();
  const teaching = getTeaching();
  const awards = getAwards();
  const achievements = getAchievements();
  const service = getService();
  const news = getNews();
  const experience = getExperience();

  return (
    <>
      <Hero config={config} />
      <Research areas={research} />
      <SelectedPublications publications={selected} myName={config.name} />
      <Projects projects={projects} />
      <Qualifications items={qualifications} />
      <Teaching entries={teaching} philosophy={config.teaching_philosophy} />
      <Experience items={experience} />
      <Awards items={awards} />
      <Achievements items={achievements} />
      <Service items={service} />
      <News items={news} />
      <Contact config={config} />
    </>
  );
}
