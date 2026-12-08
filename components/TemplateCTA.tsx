"use client";

import { FormEvent, useState } from "react";

export function TemplateCTA() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      className="rounded-2xl border border-rose-100 bg-[#fbf5f2] p-6 sm:p-8"
      aria-labelledby="template-cta-title"
    >
      <h2
        id="template-cta-title"
        className="font-serif text-2xl text-stone-800 sm:text-3xl"
      >
        Download the free wedding seating chart template
      </h2>
      {submitted ? (
        <p className="mt-5 text-stone-700" role="status">
          Thanks! Check your inbox.
        </p>
      ) : (
        <form
          className="mt-5 flex flex-col gap-3 sm:flex-row"
          onSubmit={handleSubmit}
        >
          <label className="sr-only" htmlFor="template-email">
            Email address
          </label>
          <input
            className="min-w-0 flex-1 rounded-full border border-stone-300 bg-white px-5 py-3 text-base text-stone-800 outline-none placeholder:text-stone-400 focus:border-rose-700 focus:ring-2 focus:ring-rose-200"
            id="template-email"
            name="email"
            type="email"
            placeholder="Your email address"
            required
          />
          <button
            className="rounded-full bg-rose-800 px-6 py-3 font-medium text-white transition-colors hover:bg-rose-900"
            type="submit"
          >
            Get the template
          </button>
        </form>
      )}
    </section>
  );
}
