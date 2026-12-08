import { TemplateCTA } from "@/components/TemplateCTA";

export const metadata = {
  title: "Free Wedding Seating Chart Template",
  description: "Get the free wedding seating chart template by email.",
};

export default function FreeTemplatePage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="mb-8 font-serif text-4xl text-stone-800 sm:text-5xl">
        Your wedding seating chart, made simpler
      </h1>
      <TemplateCTA />
    </section>
  );
}
