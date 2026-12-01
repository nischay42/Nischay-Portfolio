import { Nav } from "@/components/Nav";
import { ProjectCard } from "@/components/ProjectCard";
import { SkillGroup } from "@/components/SkillGroup";
import { Contact } from "@/components/Contact";
// import Image from "next/image";

const about = [
  "I'm Nischay, a full-stack developer who enjoys taking an idea all the way from the first component to a live deployment.",
  "I work mainly with React, Next.js, Node.js and PostgreSQL. I learn best by building real things, and I'd rather ship something and fix what breaks than keep watching tutorials.",
  "Away from the keyboard, I play chess.",
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Nischay Dilhor",
    alternateName: "Nischay",
    url: "https://nischay.is-a-fullstack.dev",
    jobTitle: "Full-Stack Developer",
    sameAs: [
      "https://github.com/nischay42",
      "https://x.com/nischay42",
      "https://www.linkedin.com/in/nischay-dilhor-42b1a22b1/",
    ],
  };
  
  return (
    <div className="font-sans dark:bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Navbar */}
      <Nav />
      <main className="px-6 md:px-20 lg:px-60">
        {/* Home section */}
        <section
          id="home"
          className="grid min-h-[calc(100vh-6rem)] items-center gap-10 py-2 md:grid-cols-[1.2fr_1fr] md:gap-14"
        >
          <div className="flex flex-col gap-5">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Nischay Dilhor
            </h1>

            <p className="text-md leading-relaxed text-zinc-500 dark:text-zinc-400">
              Full-stack developer who likes taking an idea from the first
              component to a live deployment, and who cares about the details
              that make an app feel right.
            </p>

            <p className="text-md leading-relaxed text-zinc-500 dark:text-zinc-400">
              I build with React, Next.js, Node.js and PostgreSQL, and I've
              shipped projects like Play and MysteryMessage from start to
              finish.
            </p>

            <p className="text-md leading-relaxed text-zinc-500 dark:text-zinc-400">
              When I'm not building, I'm usually playing chess.
            </p>

            <p className="text-md leading-relaxed text-zinc-500 dark:text-zinc-400">
              <span className="font-medium text-foreground">Open to Work</span>:
              Full-time roles, remote or in-office.{" "}
              <a
                href="#contact"
                className="font-semibold text-foreground underline underline-offset-4"
              >
                Let's talk.
              </a>
            </p>
          </div>

          {/* Image area: empty for now */}
          {/* <div className="relative aspect-4/3 h-80 w-full overflow-hidden rounded-xl dark:border-zinc-800"> */}
            {/* <div className="relative order-first aspect-4/3 w-full overflow-hidden rounded-xl md:order-none md:aspect-auto md:h-80 dark:border-zinc-800">
              <Image
                src="/me.png"
                alt="Photo of Nischay"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div> */}
          {/* </div> */}
        </section>

        {/* Projects section */}
        <section id="projects" className="h-auto mb-25">
          <h2 className="text-2xl font-semibold mb-5">Projects</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <ProjectCard
              title="Play"
              stack="React / TypeScript / Express / MongoDB / Cloudinary"
              description="A YouTube-style video platform with playlists, likes, comments and subscriptions."
              image="/projects/play.png"
              liveUrl="https://play-01.vercel.app/"
              repoUrl="https://github.com/nischay42/Play"
            />
            <ProjectCard
              title="MysteryMessage"
              stack="Next.js / Prisma / PostgreSQL / Zod / Resend / Cloudflare Workers AI"
              description="Anonymous messaging with email verification and AI-suggested prompts."
              image="/projects/mystery-message.png"
              liveUrl="https://mysterymessage.is-local.org/"
              repoUrl="https://github.com/nischay42/Mystery-message"
            />
          </div>
        </section>

        {/* Skills section */}
        <section id="skills" className="h-auto py-5">
          <h2 className="text-2xl font-semibold">Skills</h2>
          <SkillGroup
            title="Frontend"
            skills={[
              "React",
              "Next.js",
              "TypeScript",
              "Tailwind CSS",
              "shadcn/ui",
            ]}
          />
          <SkillGroup
            title="Backend"
            skills={["Node.js", "Express", "NextAuth"]}
          />
          <SkillGroup
            title="Database"
            skills={["PostgreSQL", "Prisma", "MongoDB"]}
          />
          <SkillGroup
            title="Tools"
            skills={["Git", "GitHub", "Postman", "Vercel", "VS Code"]}
          />
        </section>

        {/* About section */}
        <section id="about" className="py-20">
          <h2 className="text-2xl font-semibold">About</h2>
          <ul className="max-w-2xl space-y-4 text-md leading-relaxed text-zinc-600 dark:text-zinc-400">
            {about.map((line) => (
              <li key={line} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500"
                />
                {line}
              </li>
            ))}
            <li className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500"
              />
              <span>
                I'm open to full-time roles, remote or in-office.{" "}
                <a
                  href="#contact"
                  className="font-semibold text-foreground underline underline-offset-4"
                >
                  Let's talk.
                </a>
              </span>
            </li>
          </ul>
        </section>

        {/* Contact section */}
        <Contact />
      </main>
    </div>
  );
}
