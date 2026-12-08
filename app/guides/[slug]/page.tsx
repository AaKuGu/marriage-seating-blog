import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { TemplateCTA } from "@/components/TemplateCTA";
import { getAllPosts, getHeadings, getPost } from "@/lib/posts";

type GuidePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const headings = getHeadings(post.content);
  const headingIndex = { current: 0 };

  return (
    <article className="mx-auto max-w-[720px] px-5 py-14 sm:px-8 sm:py-20">
      <header className="mb-9">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-rose-800">
          Wedding guide
        </p>
        <h1 className="font-serif text-4xl leading-tight text-stone-800 sm:text-5xl">
          {post.title}
        </h1>
        <time
          className="mt-5 block text-base text-stone-500"
          dateTime={post.date}
        >
          {new Date(`${post.date}T12:00:00`).toLocaleDateString("en", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
      </header>
      {headings.length > 0 && (
        <nav
          className="mb-10 rounded-xl bg-[#fbf8f6] p-6"
          aria-label="Table of contents"
        >
          <h2 className="font-serif text-xl text-stone-800">In this guide</h2>
          <ul className="mt-3 space-y-2 text-base">
            {headings.map((heading) => (
              <li key={heading.id}>
                <a
                  className="text-rose-800 underline decoration-rose-200 underline-offset-4 hover:text-rose-950"
                  href={`#${heading.id}`}
                >
                  {heading.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="prose-content">
        <MDXRemote
          source={post.content}
          components={{
            TemplateCTA,
            h2: ({ children, ...props }) => {
              const heading = headings[headingIndex.current++];
              return (
                <h2 id={heading?.id} {...props}>
                  {children}
                </h2>
              );
            },
          }}
        />
      </div>
      <div className="mt-12">
        <TemplateCTA />
      </div>
    </article>
  );
}
