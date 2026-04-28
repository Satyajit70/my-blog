import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import type { Metadata } from 'next';
import PostCard from '@/components/PostCard';

export const metadata: Metadata = { title: 'Blog' };

function getAllPosts() {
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
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <div className="section">
      <div className="container-narrow">
        <div className="page-header">
          <h1 className="page-title">All Posts</h1>
          <p className="page-subtitle">
            {posts.length} article{posts.length !== 1 ? 's' : ''} on development, startups & tech.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="empty-state">
            <svg className="empty-state-icon" width="48" height="48" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
            <h3>No posts yet</h3>
            <p>Add a Markdown file in <code>content/posts/</code> to get started.</p>
          </div>
        ) : (
          <div className="posts-grid">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}