declare module "bibtex-parse-js" {
  export interface BibEntry {
    entryType: string;
    citationKey: string;
    entryTags: Record<string, string>;
  }
  export function toJSON(bibtex: string): BibEntry[];
  export function toBibtex(json: BibEntry[]): string;
}
