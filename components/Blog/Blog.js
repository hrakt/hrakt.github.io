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
      subtitle={
        <>
          Notes on <em>building</em> for the web.
        </>
      }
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
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
          </Link>
        </Section>
      ))
    )}

    <Section bordered={false} className={styles.spacer} />
  </>
);

export default Blog;
