import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };

function getPost(slug: string) {
  const filePath = path.join(process.cwd(), 'content/posts', `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw);
  return { ...data, content, readingTime: readingTime(content).text } as any;
}

export async function generateStaticParams() {
  const dir = path.join(process.cwd(), 'content/posts');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => ({ slug: f.replace('.md', '') }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: 'Post Not Found' };
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const formattedDate = new Date(post.date).toLocaleDateString('en-IN', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <article className="post-layout">
      <div className="container-narrow">

        <Link href="/blog" className="back-link">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back to Blog
        </Link>

        {post.tags && (
          <div className="post-tags">
            {post.tags.map((tag: string, i: number) => (
              <span key={tag} className={`tag ${i === 0 ? 'tag-primary' : ''}`}>{tag}</span>
            ))}
          </div>
        )}

        <h1 className="post-title">{post.title}</h1>

        <div className="post-meta">
          <time dateTime={post.date}>{formattedDate}</time>
          <span className="post-meta-dot">·</span>
          <span>{post.readingTime}</span>
        </div>

        <div className="prose">
          <MDXRemote source={post.content} />
        </div>

        <div className="post-footer">
          <Link href="/blog" className="btn btn-ghost">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            All Posts
          </Link>
          <Link href="/about" className="btn btn-ghost">About the Author</Link>
        </div>

      </div>
    </article>
  );
}