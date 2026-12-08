export const metadata = {
  title: "About",
  description:
    "Learn about SeatingChart and its practical, free wedding seating chart guides.",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <h1 className="font-serif text-4xl text-stone-800">About</h1>
      <div className="mt-5 space-y-5 leading-8 text-stone-600">
        <p>
          SeatingChart shares free, practical guides to help couples plan their
          wedding reception seating chart without the stress.
        </p>
        <p>
          Our guides cover how to make and organize a seating chart, choose
          table layouts, group guests thoughtfully, handle tricky family or
          social situations, add meal choices and accessibility needs, and
          display the final chart for guests.
        </p>
        <p>
          Our goal is to provide clear, step-by-step advice that helps couples
          make decisions confidently and save time during the planning process.
          The guidance is written for real reception details rather than general
          wedding planning tips.
        </p>
        <p>
          We are continuing to add more guides and free tools for planning a
          comfortable, organized wedding reception.
        </p>
      </div>
    </section>
  );
}
