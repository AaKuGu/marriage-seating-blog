import { contactEmail } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "Read the SeatingChart privacy policy.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <h1 className="font-serif text-4xl text-stone-800">Privacy Policy</h1>
      <p className="mt-3 text-sm text-stone-500">
        Last updated: December 9, 2026
      </p>

      <div className="mt-8 space-y-8 leading-8 text-stone-600">
        <section>
          <h2 className="font-serif text-2xl text-stone-800">
            Information we collect
          </h2>
          <p className="mt-3">
            We do not currently collect personal information through forms or
            accounts.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-stone-800">
            Hosting and technical data
          </h2>
          <p className="mt-3">
            The site is hosted on Vercel, which may log basic technical data
            such as IP address, browser type, and pages visited for security and
            performance.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-stone-800">
            Personal information
          </h2>
          <p className="mt-3">We do not sell personal information.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-stone-800">
            Third-party links
          </h2>
          <p className="mt-3">
            Third-party links may lead to websites with their own privacy
            policies. Those services handle information according to their own
            terms.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-stone-800">
            Future features
          </h2>
          <p className="mt-3">
            This policy will be updated before we add features such as
            advertising, analytics, or email sign-ups, which may use cookies.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-stone-800">
            Children's privacy
          </h2>
          <p className="mt-3">
            This site is not directed at children under 13.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-stone-800">Contact</h2>
          <p className="mt-3">
            Questions about privacy can be sent to{" "}
            <a
              className="font-medium text-rose-800 underline underline-offset-4"
              href={`mailto:${contactEmail}`}
            >
              {contactEmail}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
