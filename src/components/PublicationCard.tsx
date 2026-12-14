"use client";

import { ExternalLink } from "lucide-react";
import { useState } from "react";
import type { Publication } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge } from "./Badge";

function parseMyName(full: string): { last: string; initial: string } {
  const tokens = full.replace(/^Dr\.\s*/, "").split(/\s+/).filter(Boolean);
  return {
    last: (tokens[tokens.length - 1] ?? "").replace(/[^a-z]/gi, "").toLowerCase(),
    initial: (tokens[0] ?? "").charAt(0).toLowerCase(),
  };
}

function isMe(author: string, me: { last: string; initial: string }): boolean {
  const cleaned = author.replace(/\s+/g, " ").trim();
  let last = "";
  let firstInitial = "";
  if (cleaned.includes(",")) {
    const [l, rest] = cleaned.split(",", 2);
    last = l.trim().toLowerCase();
    firstInitial = (rest ?? "").trim().charAt(0).toLowerCase();
  } else {
    const parts = cleaned.split(" ");
    last = parts[parts.length - 1].toLowerCase();
    firstInitial = parts[0].charAt(0).toLowerCase();
  }
  return last === me.last && firstInitial === me.initial;
}

const TYPE_LABEL: Record<string, string> = {
  journal: "Journal",
  conference: "Conference",
  "book-chapter": "Book Chapter",
  preprint: "Preprint",
  dataset: "Dataset",
  other: "Other",
};

const ACTION_CLASS =
  "inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-secondary transition-colors hover:border-accent/40 hover:text-accent sm:px-2.5 sm:py-1";

export function PublicationCard({
  pub,
  myName,
  className,
}: {
  pub: Publication;
  myName: string;
  className?: string;
}) {
  const [showAbstractNotice, setShowAbstractNotice] = useState(false);
  const me = parseMyName(myName);
  const isCoAuthor =
    !pub.isFirstAuthor && pub.authors.some((a) => isMe(a, me));
  const venueYear = [pub.venue, pub.year].filter(Boolean).join(", ");
  const linkHref = pub.doi ? `https://doi.org/${pub.doi}` : pub.url;

  return (
    <article
      className={cn(
        "rounded-lg border border-border bg-surface p-4 shadow-card transition-shadow hover:shadow-hover sm:p-5",
        className,
      )}
    >
      {/* Title takes full width on mobile; badges wrap beneath it */}
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
        <h3 className="min-w-0 flex-1 basis-full font-serif text-base font-semibold leading-snug text-primary sm:basis-auto sm:text-lg">
          {linkHref ? (
            <a
              href={linkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent hover:underline decoration-accent/40 underline-offset-4"
            >
              {pub.title}
            </a>
          ) : (
            pub.title
          )}
        </h3>
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge tone="accent">{TYPE_LABEL[pub.type] ?? pub.type}</Badge>
          {pub.isFirstAuthor && <Badge tone="green">First Author</Badge>}
          {isCoAuthor && <Badge tone="neutral">Co-author</Badge>}
          {pub.isCorresponding && <Badge tone="accent">Corresponding</Badge>}
          {pub.status === "Under Review" && <Badge tone="amber">Under Review</Badge>}
          {pub.status === "Ongoing" && <Badge tone="accent">Ongoing</Badge>}
          {pub.status === "Accepted" && <Badge tone="green">Accepted</Badge>}
        </div>
      </div>

      <p className="mt-2 text-[13px] leading-relaxed text-secondary sm:text-sm">
        {pub.authors.map((a, i) => (
          <span key={i}>
            {i > 0 && ", "}
            <span className={isMe(a, me) ? "font-semibold text-primary" : undefined}>
              {a}
            </span>
          </span>
        ))}
      </p>
      <p className="mt-1 text-[13px] text-secondary sm:text-sm">
        <cite className="not-italic font-medium text-primary/80">{venueYear}</cite>
      </p>

      {pub.abstract ? (
        <details className="group mt-3">
          <summary className="cursor-pointer text-xs font-medium text-accent hover:underline">
            Abstract
          </summary>
          <p className="mt-2 text-[13px] leading-relaxed text-secondary sm:text-sm">
            {pub.abstract}
          </p>
          {pub.url && (
            <a
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
            >
              <ExternalLink className="h-3 w-3" />
              {pub.url}
            </a>
          )}
        </details>
      ) : (
        <button
          type="button"
          onClick={() => setShowAbstractNotice(true)}
          className="mt-3 text-xs font-medium text-accent hover:underline"
        >
          Abstract
        </button>
      )}

      {(pub.doi || pub.url) && (
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3">
        {pub.doi && (
          <a
            href={`https://doi.org/${pub.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className={ACTION_CLASS}
          >
            <ExternalLink className="h-3.5 w-3.5" /> DOI
          </a>
        )}
        {pub.url && pub.url !== `https://doi.org/${pub.doi}` && (
          <a
            href={pub.url}
            target="_blank"
            rel="noopener noreferrer"
            className={ACTION_CLASS}
          >
            <ExternalLink className="h-3.5 w-3.5" /> Link
          </a>
        )}
      </div>
      )}

      {showAbstractNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowAbstractNotice(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Abstract"
        >
          <div
            className="w-full max-w-sm rounded-lg border border-border bg-surface p-5 shadow-hover"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="font-serif text-base font-semibold text-primary">Abstract</h4>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              The abstract for this paper will be uploaded soon.
            </p>
            <button
              type="button"
              onClick={() => setShowAbstractNotice(false)}
              className="mt-4 inline-flex items-center justify-center rounded-md bg-accent px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-accent-strong"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
