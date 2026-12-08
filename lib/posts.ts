import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/posts");

export type Post = {
  title: string;
  description: string;
  date: string;
  slug: string;
  content: string;
};

export function getAllPosts(): Post[] {
  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => {
      const source = fs.readFileSync(
        path.join(postsDirectory, fileName),
        "utf8",
      );
      const { content, data } = matter(source);

      return {
        title: String(data.title),
        description: String(data.description),
        date: String(data.date),
        slug: String(data.slug),
        content,
      };
    })
    .sort((first, second) => second.date.localeCompare(first.date));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getHeadings(content: string): { title: string; id: string }[] {
  return Array.from(content.matchAll(/^##\s+(.+)$/gm), ([, title]) => ({
    title: title.trim(),
    id: title
      .trim()
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-"),
  }));
}
