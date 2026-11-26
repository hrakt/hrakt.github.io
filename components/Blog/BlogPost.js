import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import Section from "../Section/Section";
import PageHeader from "./PageHeader";
import { formatDate } from "./formatDate";
import styles from "./BlogPost.module.scss";

const BlogPost = ({ post }) => (
  <>
    <PageHeader
      backHref="/blog"
      backLabel="All posts"
      title={post.fields.title}
      subtitle={formatDate(post.fields.date)}
    />
    <Section bordered={false} className={styles.body}>
      <article className={styles.content}>
        {documentToReactComponents(post.fields.body)}
      </article>
    </Section>
  </>
);

export default BlogPost;
