import { contactEmail } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description:
    "Contact SeatingChart with questions, suggestions, or corrections.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <h1 className="font-serif text-4xl text-stone-800">Contact</h1>
      <div className="mt-5 space-y-4 leading-8 text-stone-600">
        <p>
          Have a question, suggestion, or correction? We would like to hear from
          you.
        </p>
        <p>
          Email{" "}
          <a
            className="font-medium text-rose-800 underline underline-offset-4"
            href={`mailto:${contactEmail}`}
          >
            {contactEmail}
          </a>
        </p>
        <p>We usually reply within a few days.</p>
      </div>
    </section>
  );
}
