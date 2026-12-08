import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Plan your wedding seating chart, the easy way",
  description:
    "Find practical wedding seating guides and download a free seating chart template.",
  openGraph: {
    title: "Plan your wedding seating chart, the easy way",
    description:
      "Find practical wedding seating guides and download a free seating chart template.",
  },
};

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <section className="rounded-[2rem] bg-[#fbf5f2] px-6 py-14 text-center sm:px-12 sm:py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-rose-800">
          Free guides and templates to seat every guest without the stress.
        </p>
        <h1 className="mx-auto max-w-3xl font-serif text-4xl leading-tight text-stone-800 sm:text-6xl">
          Plan your wedding seating chart, the easy way
        </h1>
        <Link
          className="mt-8 inline-flex rounded-full bg-rose-800 px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-rose-900"
          href="/free-template"
        >
          Get the free template
        </Link>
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
