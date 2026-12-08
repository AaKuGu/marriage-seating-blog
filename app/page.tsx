import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

export const metadata = {
  title: "Plan your wedding seating chart, the easy way",
  description:
    "Free, step-by-step guides to help you plan and organize your wedding seating chart without the stress.",
  openGraph: {
    url: siteUrl,
    title: "Plan your wedding seating chart, the easy way",
    description:
      "Free, step-by-step guides to help you plan and organize your wedding seating chart without the stress.",
  },
};

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <section className="rounded-[2rem] bg-[#fbf5f2] px-6 py-14 text-center sm:px-12 sm:py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-rose-800">
          Free, step-by-step guides to plan your wedding seating chart without
          the stress.
        </p>
        <h1 className="mx-auto max-w-3xl font-serif text-4xl leading-tight text-stone-800 sm:text-6xl">
          Plan your wedding seating chart, the easy way
        </h1>
      </section>
      <section className="mx-auto mt-16 max-w-3xl">
        <div className="mb-7 flex items-end justify-between gap-4">
          <h2 className="font-serif text-3xl text-stone-800">Latest guides</h2>
          <Link
            className="text-sm font-semibold text-rose-800 hover:text-rose-950"
            href="/guides"
          >
            All guides
          </Link>
        </div>
        <ul className="divide-y divide-rose-100">
          {posts.map((post) => (
            <li className="py-5" key={post.slug}>
              <Link
                className="font-serif text-xl text-stone-800 hover:text-rose-800"
                href={`/guides/${post.slug}`}
              >
                {post.title}
              </Link>
              <p className="mt-2 text-base leading-7 text-stone-600">
                {post.description}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
