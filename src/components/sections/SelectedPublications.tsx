import Link from "next/link";
import type { Publication } from "@/lib/types";
import { MotionCard } from "../motion/MotionCard";
import { PublicationCard } from "../PublicationCard";
import { Section } from "../Section";

export function SelectedPublications({
  publications,
  myName,
}: {
  publications: Publication[];
  myName: string;
}) {
  return (
    <Section
      id="publications"
      heading="Selected Publications"
      subtitle="A few recent highlights. See the publications page for the full list."
    >
      <div className="space-y-4">
        {publications.map((pub) => (
          <MotionCard key={pub.id}>
            <PublicationCard pub={pub} myName={myName} />
          </MotionCard>
        ))}
      </div>
      <p className="mt-5 text-sm">
        <Link href="/publications" className="font-medium text-accent hover:underline">
          View all publications →
        </Link>
      </p>
    </Section>
  );
}
