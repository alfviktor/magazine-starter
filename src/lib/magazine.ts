// Magazine content loader. Reads markdown files from src/content/magazine/
// at build time and turns them into typed issues for the magazine pages.
// One markdown file per issue, YAML frontmatter for metadata, simple block
// markdown for the body: ## headings, plain paragraphs, > pull quotes,
// ![alt](src) images.

import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import matter from 'gray-matter';

export type MagazineBlock =
  | { kind: 'heading'; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'pullquote'; text: string }
  | { kind: 'image'; src: string; description: string };

export type MagazineIssue = {
  issue: number;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  hook: string;
  summary: string;
  byline?: string;
  coverImage?: string;
  coverDescription?: string;
  created: string;
  status: 'drafting' | 'outline' | 'final';
  blocks: MagazineBlock[];
  colophon?: string;
};

const CONTENT_DIR = join(process.cwd(), 'src/content/magazine');

function parseBody(md: string): MagazineBlock[] {
  const blocks: MagazineBlock[] = [];
  const lines = md.split('\n');
  let paragraph: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    blocks.push({ kind: 'paragraph', text: paragraph.join(' ').trim() });
    paragraph = [];
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (line === '') {
      flushParagraph();
      continue;
    }
    if (line.startsWith('## ')) {
      flushParagraph();
      blocks.push({ kind: 'heading', text: line.slice(3).trim() });
      continue;
    }
    if (line.startsWith('> ')) {
      flushParagraph();
      blocks.push({ kind: 'pullquote', text: line.slice(2).trim() });
      continue;
    }
    if (line.startsWith('![')) {
      flushParagraph();
      const match = line.match(/^!\[([^\]]*)\]\(([^)]+)\)\s*$/);
      if (match) {
        blocks.push({ kind: 'image', description: match[1], src: match[2] });
      }
      continue;
    }
    paragraph.push(line);
  }
  flushParagraph();
  return blocks;
}

function loadIssueFile(filename: string): MagazineIssue {
  const raw = readFileSync(join(CONTENT_DIR, filename), 'utf-8');
  const { data, content } = matter(raw);
  const fm = data as Record<string, unknown>;

  return {
    issue: Number(fm.issue),
    slug: String(fm.slug),
    category: String(fm.category),
    title: String(fm.title),
    subtitle: String(fm.subtitle),
    hook: String(fm.hook),
    summary: String(fm.summary),
    byline: fm.byline ? String(fm.byline) : undefined,
    coverImage: fm.coverImage ? String(fm.coverImage) : undefined,
    coverDescription: fm.coverDescription ? String(fm.coverDescription) : undefined,
    created: String(fm.created),
    status: (fm.status as MagazineIssue['status']) ?? 'drafting',
    blocks: parseBody(content),
    colophon: fm.colophon ? String(fm.colophon) : undefined,
  };
}

let cache: MagazineIssue[] | null = null;

export function getAllIssues(): MagazineIssue[] {
  if (cache) return cache;
  const files = readdirSync(CONTENT_DIR).filter(f => f.endsWith('.md'));
  cache = files
    .map(loadIssueFile)
    .sort((a, b) => b.issue - a.issue);
  return cache;
}

export function getIssueBySlug(slug: string): MagazineIssue | null {
  return getAllIssues().find(i => i.slug === slug) ?? null;
}
