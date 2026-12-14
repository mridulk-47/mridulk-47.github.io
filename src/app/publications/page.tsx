import type { Metadata } from "next";
import { getConfig } from "@/lib/content";
import { getAllPublications } from "@/lib/publications";
import { PublicationsBrowser } from "@/components/PublicationsBrowser";

export const metadata: Metadata = {
  title: "Publications",
  description: "Full list of publications, preprints, and datasets.",
};

export default function PublicationsPage() {
  const config = getConfig();
  const publications = getAllPublications();
  return (
    <PublicationsBrowser
      publications={publications}
      myName={config.name}
      metrics={config.metrics}
    />
  );
}
