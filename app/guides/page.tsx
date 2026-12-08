import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Wedding Seating Guides",
  description: "Browse all of our practical wedding seating chart guides.",
};

export default function GuidesPage() {
  const posts = getAllPosts();

  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <h1 className="font-serif text-4xl text-stone-800 sm:text-5xl">
        Wedding seating guides
      </h1>
      <ul className="mt-8 divide-y divide-rose-100">
        {posts.map((post) => (
          <li className="py-6" key={post.slug}>
            <Link
              className="font-serif text-2xl text-stone-800 hover:text-rose-800"
              href={`/guides/${post.slug}`}
            >
              {post.title}
            </Link>
            <p className="mt-2 text-base leading-7 text-stone-600">
              {post.description}
            </p>
            <time
              className="mt-3 block text-sm text-stone-500"
              dateTime={post.date}
            >
              {new Date(`${post.date}T12:00:00`).toLocaleDateString("en", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </li>
        ))}
      </ul>
    </section>
  );
}
