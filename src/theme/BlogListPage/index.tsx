import React from "react";
import clsx from "clsx";

import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import {
  PageMetadata,
  HtmlClassNameProvider,
  ThemeClassNames,
} from "@docusaurus/theme-common";
import { useDateTimeFormat } from "@docusaurus/theme-common/internal";
import BlogLayout from "@theme/BlogLayout";
import Heading from "@theme/Heading";
import SearchMetadata from "@theme/SearchMetadata";
import type { Props } from "@theme/BlogListPage";
import BlogListPageStructuredData from "@theme/BlogListPage/StructuredData";

import styles from "./styles.module.css";

type Post = {
  title: string;
  permalink: string;
  date: string;
};

type YearGroup = {
  year: string;
  posts: Post[];
};

// Groups posts by year, newest year first and newest post first within a year.
// Relies on `postsPerPage: "ALL"` in docusaurus.config.ts so that every post
// is passed to this page.
function groupPostsByYear(items: Props["items"]): YearGroup[] {
  const posts = items
    .map(({ content }) => ({
      title: content.metadata.title,
      permalink: content.metadata.permalink,
      date: content.metadata.date,
    }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const groups: YearGroup[] = [];
  for (const post of posts) {
    const year = String(new Date(post.date).getUTCFullYear());
    const lastGroup = groups[groups.length - 1];
    if (lastGroup && lastGroup.year === year) {
      lastGroup.posts.push(post);
    } else {
      groups.push({ year, posts: [post] });
    }
  }
  return groups;
}

function BlogListPageMetadata(props: Props): JSX.Element {
  const { metadata } = props;
  const {
    siteConfig: { title: siteTitle },
  } = useDocusaurusContext();
  const { blogDescription, blogTitle, permalink } = metadata;
  const isBlogOnlyMode = permalink === "/";
  const title = isBlogOnlyMode ? siteTitle : blogTitle;
  return (
    <>
      <PageMetadata title={title} description={blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
    </>
  );
}

const GITHUB_URL = "https://github.com/Devsh-Graphics-Programming";
const NABLA_URL = "https://github.com/Devsh-Graphics-Programming/Nabla";

function GitHubIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

// The DevSH mark: a nabla.
function NablaIcon(): JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    >
      <path d="M4.5 6h15L12 19.5z" />
    </svg>
  );
}

// The GitHub and Nabla buttons above the post list.
function LinkButtons(): JSX.Element {
  return (
    <ul className={styles.linkButtons}>
      <li>
        <Link className={clsx(styles.pill, styles.pillSolid)} to={GITHUB_URL}>
          <GitHubIcon />
          GitHub
        </Link>
      </li>
      <li>
        <Link className={styles.pill} to={NABLA_URL}>
          <NablaIcon />
          Nabla
        </Link>
      </li>
    </ul>
  );
}

function YearSection({ year, posts }: YearGroup): JSX.Element {
  const dateTimeFormat = useDateTimeFormat({
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

  return (
    <section className={styles.year}>
      <Heading as="h2" id={year} className={styles.yearHeading}>
        {year}
      </Heading>
      <ul className={styles.posts}>
        {posts.map((post) => (
          <li key={post.permalink} className={styles.post}>
            <time dateTime={post.date} className={styles.date}>
              {dateTimeFormat.format(new Date(post.date))}
            </time>
            <Link to={post.permalink} className={styles.title}>
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function BlogListPageContent({ items }: Props): JSX.Element {
  const years = groupPostsByYear(items);
  return (
    <BlogLayout>
      <LinkButtons />
      {years.map((group) => (
        <YearSection key={group.year} {...group} />
      ))}
    </BlogLayout>
  );
}

export default function BlogListPage(props: Props): JSX.Element {
  return (
    <HtmlClassNameProvider
      className={clsx(
        ThemeClassNames.wrapper.blogPages,
        ThemeClassNames.page.blogListPage,
      )}
    >
      <BlogListPageMetadata {...props} />
      <BlogListPageStructuredData {...props} />
      <BlogListPageContent {...props} />
    </HtmlClassNameProvider>
  );
}
