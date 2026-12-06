import Link from "next/link";
import Section from "../Section/Section";
import PageHeader from "./PageHeader";
import { formatDate } from "./formatDate";
import styles from "./Blog.module.scss";

const Blog = ({ posts }) => (
  <>
    <PageHeader
      backHref="/"
      backLabel="Home"
      title="Writing."
      subtitle="Notes on building for the web."
    />

    {posts.length === 0 ? (
      <Section>
        <p className={styles.empty}>No posts yet. Check back soon.</p>
      </Section>
    ) : (
      posts.map((post) => (
        <Section key={post.sys?.id || post.fields.slug} flush>
          <Link href={`/blog/${post.fields.slug}`} className={styles.post}>
            <time className={styles.date} dateTime={post.fields.date}>
              {formatDate(post.fields.date)}
            </time>
            <span className={styles.postTitle}>{post.fields.title}</span>
            <svg
              className={styles.arrow}
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14 M13 6l6 6-6 6" />
            </svg>
          </Link>
        </Section>
      ))
    )}

    <Section bordered={false} className={styles.spacer} />
  </>
);

export default Blog;
