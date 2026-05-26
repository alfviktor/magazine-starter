import * as React from 'react';
import type { Metadata } from 'next';
import NextLink from 'next/link';
import { notFound } from 'next/navigation';
import {
  getAllIssues,
  getIssueBySlug,
  type MagazineBlock,
  type MagazineIssue,
} from '@/lib/magazine';

export function generateStaticParams() {
  return getAllIssues().map(i => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const issue = getIssueBySlug(slug);
  if (!issue) return {};
  return {
    title: `${issue.category}: ${issue.title}`,
    description: issue.hook,
  };
}

export default async function IssuePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const issue = getIssueBySlug(slug);
  if (!issue) notFound();

  if (issue.blocks.length === 0) {
    return <ComingSoon issue={issue} />;
  }

  return (
    <article className="MagazineIssue">
      <header className="MagazineIssue__masthead">
        <p className="MagazineIssue__category">{issue.category}</p>
        <h1 className="MagazineIssue__title">{issue.title}</h1>
        <p className="MagazineIssue__subtitle">{issue.subtitle}</p>
        {issue.byline && (
          <p className="MagazineIssue__byline">{issue.byline}</p>
        )}
        <p className="MagazineIssue__date">{formatMonth(issue.created)}</p>
      </header>

      {issue.coverImage && (
        <figure className="MagazineIssue__cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={issue.coverImage} alt={issue.coverDescription ?? issue.title} />
        </figure>
      )}

      <hr className="MagazineIssue__rule" aria-hidden="true" />

      <div className="MagazineIssue__body">{renderBlocks(issue.blocks)}</div>

      {issue.colophon && <p className="MagazineColophon">{issue.colophon}</p>}

      <p style={{ textAlign: 'center' }}>
        <NextLink href="/" className="MagazineBack">
          ← All Issues
        </NextLink>
      </p>
    </article>
  );
}

function renderBlocks(blocks: MagazineBlock[]) {
  type Group = {
    header: string;
    children: Exclude<MagazineBlock, { kind: 'heading' }>[];
  };
  const groups: Group[] = [];
  let current: Group | null = null;

  for (const block of blocks) {
    if (block.kind === 'heading') {
      current = { header: block.text, children: [] };
      groups.push(current);
    } else if (current) {
      current.children.push(block);
    }
  }

  return groups.map((group, gi) => (
    <section key={gi} className="MagazinePiece">
      <h2 className="MagazinePiece__header">{group.header}</h2>
      {group.children.map((block, bi) => {
        if (block.kind === 'paragraph') {
          return (
            <p key={bi} className="MagazineBody">
              {block.text}
            </p>
          );
        }
        if (block.kind === 'pullquote') {
          return (
            <blockquote key={bi} className="MagazinePullquote">
              {block.text}
            </blockquote>
          );
        }
        if (block.kind === 'image') {
          return (
            <figure key={bi} className="MagazineFigure">
              {block.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={block.src} alt={block.description} />
              ) : (
                <div className="MagazineFigure__placeholder">
                  <span className="MagazineFigure__placeholder-mark">
                    Image to come
                  </span>
                </div>
              )}
              <figcaption className="MagazineFigure__caption">
                {block.description}
              </figcaption>
            </figure>
          );
        }
        return null;
      })}
    </section>
  ));
}

function ComingSoon({ issue }: { issue: MagazineIssue }) {
  return (
    <article className="MagazineIssue">
      <header className="MagazineIssue__masthead">
        <p className="MagazineIssue__category">{issue.category}</p>
        <h1 className="MagazineIssue__title">{issue.title}</h1>
        <p className="MagazineIssue__subtitle">{issue.subtitle}</p>
        {issue.byline && (
          <p className="MagazineIssue__byline">{issue.byline}</p>
        )}
        <p className="MagazineIssue__date">In Outline</p>
      </header>
      <p style={{ textAlign: 'center', marginTop: '4rem' }}>
        <NextLink href="/" className="MagazineBack">
          ← All Issues
        </NextLink>
      </p>
    </article>
  );
}

function formatMonth(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
  });
}
