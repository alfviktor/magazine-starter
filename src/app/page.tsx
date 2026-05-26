import * as React from 'react';
import NextLink from 'next/link';
import { getAllIssues } from '@/lib/magazine';

export default function MagazineIndex() {
  const issues = getAllIssues();

  return (
    <section className="MagazineIndex">
      <header className="MagazineIndex__intro">
        <p className="MagazineIndex__eyebrow">Magazine</p>
        <h1 className="MagazineIndex__title">A Quiet Series in Markdown</h1>
        <p className="MagazineIndex__lead">
          One file per issue. No CMS. No service to provision. You write, you
          commit, the next deploy carries it.
        </p>
      </header>

      <ul className="MagazineIndex__list">
        {issues.map(issue => (
          <li key={issue.slug}>
            <NextLink
              href={`/${issue.slug}`}
              className="MagazineCard"
              aria-label={`Read ${issue.title}`}
            >
              <div className="MagazineCard__cover">
                {issue.coverImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={issue.coverImage}
                    alt={issue.coverDescription ?? `${issue.title} cover`}
                  />
                ) : (
                  <div className="MagazineCard__placeholder">No Cover</div>
                )}
              </div>
              <p className="MagazineCard__meta">{issue.category}</p>
              <h2 className="MagazineCard__title">{issue.title}</h2>
              <p className="MagazineCard__subtitle">{issue.subtitle}</p>
              <p className="MagazineCard__hook">{issue.hook}</p>
              <p className="MagazineCard__date">{formatMonth(issue.created)}</p>
              {issue.status !== 'final' && (
                <p className="MagazineCard__status">
                  {issue.status === 'drafting' ? 'Drafting' : 'In Outline'}
                </p>
              )}
            </NextLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

function formatMonth(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}
