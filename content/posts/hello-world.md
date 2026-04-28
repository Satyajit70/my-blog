---
title: "Hello World – Building My First Next.js Blog"
date: "2026-04-29"
tags: ["nextjs", "webdev", "tutorial"]
excerpt: "I built this blog using Next.js 15, Tailwind CSS, and Markdown files. Here's what I learned along the way."
---

## Why I Built This Blog

I wanted a place to document my journey building **DriveStat** — a telematics device for driver profiling.

## What's Inside

This blog is built with:
- **Next.js 15** App Router
- **Tailwind CSS** for styling
- **gray-matter** for Markdown frontmatter
- **next-mdx-remote** for rendering posts

## Code Example

```js
const posts = fs.readdirSync('content/posts')
  .map(file => matter(fs.readFileSync(file, 'utf-8')))
```

More posts coming soon!