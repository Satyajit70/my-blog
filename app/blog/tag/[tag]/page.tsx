import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PostCard from '@/components/PostCard';

type Props = { params: Promise<{ tag: string }> };

function getPostsByTag(tag: string) {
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
    .filter((post) => post.tags?.includes(tag))   // ← filter by tag
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  return { title: `Posts tagged "${tag}"` };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const posts = getPostsByTag(tag);

  if (posts.length === 0) notFound();

  return (
    <div className="section">
      <div className="container-narrow">

        <div className="page-header">
          <p className="page-subtitle">Tag</p>
          <h1 className="page-title">#{tag}</h1>
          <p className="page-subtitle">
            {posts.length} post{posts.length !== 1 ? 's' : ''} found
          </p>
        </div>

        <div className="posts-grid">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>

      </div>
    </div>
  );
}