import fs from "node:fs";
import path from "node:path";
import { toJSON } from "bibtex-parse-js";
import { getConfig } from "./content";
import type { Publication, PublicationStatus, PublicationType } from "./types";

interface BibEntry {
  entryType: string;
  citationKey: string;
  entryTags: Record<string, string>;
}

function readBib(): string {
  return fs.readFileSync(path.join(process.cwd(), "content", "publications.bib"), "utf8");
}

function mapType(entryType: string, fields: Record<string, string>): PublicationType {
  const t = entryType.toLowerCase();
  const declared = (fields.type ?? "").toLowerCase();
  if (t === "article") return "journal";
  if (t === "inproceedings" || t === "conference") return "conference";
  if (t === "inbook" || t === "incollection" || t === "book" || t === "booklet" || t === "book-chapter")
    return "book-chapter";
  if (declared.includes("dataset") || t === "dataset") return "dataset";
  if (t === "unpublished" || t === "misc" || t === "preprint" || t === "online") return "preprint";
  return "other";
}

function splitAuthors(authorString: string): string[] {
  return authorString
    .split(/\s+and\s+/i)
    .map((a) => a.trim())
    .filter(Boolean);
}

interface NameParts {
  last: string;
  firstInitial: string;
}

function parsePersonName(name: string): NameParts | null {
  // Handles "Last, First Middle" and "First Middle Last" and "Last, F. M." forms.
  const cleaned = name.replace(/\s+/g, " ").trim();
  if (!cleaned) return null;
  if (cleaned.includes(",")) {
    const [last, rest] = cleaned.split(",", 2).map((s) => s.trim());
    const firstInitial = (rest ?? "").charAt(0).toLowerCase();
    return { last: last.toLowerCase(), firstInitial };
  }
  const parts = cleaned.split(" ");
  const last = parts[parts.length - 1].toLowerCase();
  const firstInitial = parts[0].charAt(0).toLowerCase();
  return { last, firstInitial };
}

function myNameParts(): NameParts {
  const config = getConfig();
  const tokens = config.name.replace(/^Dr\.\s*/i, "").split(/\s+/).filter(Boolean);
  const last = (tokens[tokens.length - 1] ?? "").replace(/[^a-z]/gi, "").toLowerCase();
  const firstInitial = (tokens[0] ?? "").charAt(0).toLowerCase();
  return { last, firstInitial };
}

function normalizeEntry(raw: BibEntry, bibtex: string, mine: NameParts): Publication {
  const f = raw.entryTags ?? {};
  const authors = splitAuthors(f.author ?? "");
  const authorString = authors.join(", ");
  const venue =
    f.journal ??
    f.booktitle ??
    f.publisher ??
    f.organization ??
    (f.type ? String(f.type) : null) ??
    "";
  const year = parseInt(f.year ?? "0", 10) || 0;
  const status = (f.status as PublicationStatus | undefined) ?? "Published";
  const firstAuthorParts = authors[0] ? parsePersonName(authors[0]) : null;
  const isFirstAuthor = !!firstAuthorParts && firstAuthorParts.last === mine.last && firstAuthorParts.firstInitial === mine.firstInitial;
  // Corresponding author: explicit `corresponding = {true|false}` field wins,
  // then a `note` mentioning "corresponding", otherwise defaults to first author.
  const isCorresponding =
    f.corresponding !== undefined
      ? /^true$/i.test(f.corresponding)
      : /corresponding/i.test(f.note ?? "") || isFirstAuthor;
  return {
    id: raw.citationKey,
    title: f.title ?? "Untitled",
    authors,
    authorString,
    venue,
    year,
    type: mapType(raw.entryType, f),
    status,
    isFirstAuthor,
    isCorresponding,
    doi: f.doi ?? null,
    url: f.url ?? null,
    pdf: f.pdf ?? null,
    code: f.code ?? null,
    abstract: f.abstract ?? null,
    bibtex: bibtex.trim(),
    selected: /^true$/i.test(f.selected ?? ""),
  };
}

// bibtex-parse-js loses per-entry raw text, so we re-extract raw entries
// for the "Copy BibTeX" feature.
function extractRawEntries(bib: string): Map<string, string> {
  const map = new Map<string, string>();
  const re = /@(\w+)\s*\{\s*([^,\s]+)\s*,([\s\S]*?)\n\}/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(bib)) !== null) {
    map.set(m[2].toLowerCase(), m[0]);
  }
  return map;
}

export function getAllPublications(): Publication[] {
  const bib = readBib();
  const mine = myNameParts();
  const rawEntries = toJSON(bib) as unknown as BibEntry[];
  const rawMap = extractRawEntries(bib);
  return rawEntries
    .map((raw) => {
      const key = raw.citationKey.toLowerCase();
      const rawBib = rawMap.get(key) ?? "";
      return normalizeEntry(raw, rawBib, mine);
    })
    .sort(
      (a, b) =>
        statusRank(a.status) - statusRank(b.status) ||
        b.year - a.year ||
        a.title.localeCompare(b.title),
    );
}

// Display order: Published, then Accepted, then Under Review, then Ongoing/other.
function statusRank(status: string): number {
  switch (status) {
    case "Published":
      return 0;
    case "Accepted":
      return 1;
    case "Under Review":
      return 2;
    case "Ongoing":
      return 3;
    default:
      return 4;
  }
}

export function getSelectedPublications(): Publication[] {
  return getAllPublications().filter((p) => p.selected);
}

export function getPublicationStats(): { total: number; firstAuthor: number; venues: number } {
  const all = getAllPublications();
  return {
    total: all.length,
    firstAuthor: all.filter((p) => p.isFirstAuthor).length,
    venues: new Set(all.map((p) => p.venue).filter(Boolean)).size,
  };
}
