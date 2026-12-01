"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "../app/action";

const EMAIL = "nischaydilhor@gmail.com";
const SOCIALS = [
  { label: "GitHub", href: "https://github.com/nischay42", icon: GithubIcon },
  { label: "X", href: "https://x.com/nischay42", icon: XIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nischay-dilhor-42b1a22b1/", icon: LinkedinIcon },
];

const input =
  "w-full rounded-lg border border-zinc-300 bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-zinc-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 dark:border-zinc-800";

export function Contact() {
  const [state, action, pending] = useActionState<ContactState, FormData>(
    sendMessage,
    { ok: false, message: "" }
  );

  return (
    <section id="contact" className="py-5 sm:py-15 md:py-20 lg:py-20">
      <div className="grid gap-12 md:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="text-2xl font-semibold">Get in Touch</h2>
          <p className="mt-4 text-lg leading-snug text-zinc-500 dark:text-zinc-400">
            Have a role, a project or a question? Fill in the form or email me at{" "}
            <a
              href={`mailto:${EMAIL}`}
              className="font-semibold text-foreground underline underline-offset-4"
            >
              {EMAIL}
            </a>
            .
          </p>

          <h3 className="mt-8 font-semibold">Connect with me</h3>
          <ul className="mt-3 flex gap-3">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-zinc-300 transition-colors hover:bg-zinc-200 dark:border-zinc-800 dark:hover:bg-zinc-900"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form action={action} className="flex flex-col gap-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="sr-only">Full name</label>
              <input id="name" name="name" required placeholder="Full Name"
                defaultValue={state.fields?.name} autoComplete="name" className={input} />
            </div>
            <div>
              <label htmlFor="phone" className="sr-only">Phone number (optional)</label>
              <input id="phone" name="phone" type="tel" placeholder="Phone No (optional)"
                defaultValue={state.fields?.phone} autoComplete="tel" className={input} />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="sr-only">Email</label>
            <input id="email" name="email" type="email" required placeholder="Email"
              defaultValue={state.fields?.email} autoComplete="email" className={input} />
          </div>
          <div>
            <label htmlFor="message" className="sr-only">Message</label>
            <textarea id="message" name="message" required rows={4} placeholder="Message"
              defaultValue={state.fields?.message} className={`${input} resize-y`} />
          </div>

          {/* Spam trap: hidden from people, visible to bots */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
            className="absolute left-[-9999px]" />

          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-black px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-80 disabled:opacity-50 dark:bg-white dark:text-black"
          >
            {pending ? "Sending..." : "Submit"}
          </button>

          <p role="status" aria-live="polite"
            className={`min-h-5 text-sm ${state.ok ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
            {state.message}
          </p>
        </form>
      </div>
    </section>
  );
}

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}