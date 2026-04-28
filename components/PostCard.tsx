import Link from 'next/link';

interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags?: string[];
  readingTime?: string;
}

export default function PostCard({ post }: { post: Post }) {
  const formattedDate = new Date(post.date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <Link href={`/blog/${post.slug}`} className="post-card">

      {/* Tags row */}
      {post.tags && post.tags.length > 0 && (
        <div className="post-card-tags">
          <span className="tag tag-primary">{post.tags[0]}</span>
          {post.tags.slice(1, 3).map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      )}

      {/* Title */}
      <h2 className="post-card-title">{post.title}</h2>

      {/* Excerpt */}
      <p className="post-card-excerpt">{post.excerpt}</p>

      {/* Meta row */}
      <div className="post-card-meta">
        <time dateTime={post.date}>{formattedDate}</time>

        {post.readingTime && (
          <>
            <span className="post-card-meta-dot">·</span>
            <span>{post.readingTime}</span>
          </>
        )}

        {/* Arrow */}
        <svg
          className="post-card-arrow"
          width="16" height="16" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </div>

    </Link>
  );
}