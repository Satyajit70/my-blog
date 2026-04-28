import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import PostCard from '@/components/PostCard';

function getPosts() {
  const dir = path.join(process.cwd(), 'content/posts');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((filename) => {
      const slug = filename.replace('.md', '');
      const raw = fs.readFileSync(path.join(dir, filename), 'utf-8');
      const { data, content } = matter(raw);
      return { slug, ...data, readingTime: readingTime(content).text } as any;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);
}

export default function HomePage() {
  const posts = getPosts();
  return (
    <>
      {/* Hero */}
      <section className="hero-section">
        <div className="container-narrow">
          <span className="tag tag-primary hero-label">Personal Blog</span>
          <h1 className="hero-title">
            Thoughts on<br />
            <em>building things</em><br />
            that matter.
          </h1>
          <p className="hero-subtitle">
            I write about software development, startups, computer vision,
            and lessons from building real-world products.
          </p>
          <div className="hero-actions">
            <Link href="/blog" className="btn btn-primary">
              Read the Blog
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link href="/about" className="btn btn-ghost">About Me</Link>
          </div>
        </div>
      </section>

      {/* Latest Posts */}
      {posts.length > 0 && (
        <section className="section">
          <div className="container-narrow">
            <div className="section-header">
              <h2 className="section-title">Latest Posts</h2>
              <Link href="/blog" className="section-link">
                View all
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
            <div className="posts-grid">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container-narrow">
          <div className="cta-banner">
            <div>
              <h3 className="cta-banner-title">Have a project idea?</h3>
              <p className="cta-banner-desc">
                Always open to interesting conversations about tech and startups.
              </p>
            </div>
            <Link href="/about" className="btn btn-primary">Get in Touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}