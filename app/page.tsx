import { site, projects, contributions, contributionsIntro } from "@/lib/site";
import { SocialRow } from "@/components/social-row";
import { LocalClock } from "@/components/local-clock";
import { RecentlyPlayed } from "@/components/recently-played";
import { ProjectCard } from "@/components/project-card";
import { Contact } from "@/components/contact";
import { Icon } from "@/components/icons";

export const dynamic = "force-static";

const container = "mx-auto w-full max-w-7xl px-6 sm:px-10";

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="mb-8 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <>
      <section className={`${container} pt-6 pb-12 sm:pt-16 sm:pb-16`}>
        <div className="grid items-center gap-7 sm:gap-8 lg:grid-cols-[1fr_300px] lg:gap-16">
          <div>
            <h1 className="text-5xl font-semibold leading-[0.95] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
              Joseph
              <br />
              Kerper
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-(--ink-dim)">
              {site.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="inline-flex items-center gap-1.5 text-sm text-(--ink-dim)">
                <Icon.pin className="h-4 w-4 text-(--ink-faint)" />
                {site.location}
              </span>
              <LocalClock />
              <span className="hidden h-4 w-px bg-(--line) sm:block" />
              <SocialRow />
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-48 overflow-hidden rounded-2xl border border-(--line) sm:max-w-64 lg:mx-0 lg:max-w-none">
            <img
              src="/images/picture.webp"
              alt="Joseph Kerper"
              width={960}
              height={768}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-10 sm:mt-20">
          <RecentlyPlayed />
        </div>
      </section>

      <section id="work" className={`${container} scroll-mt-24 py-14`}>
        <SectionHeading>Projects</SectionHeading>
        <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section id="open-source" className={`${container} scroll-mt-24 py-10`}>
        <SectionHeading>Open source</SectionHeading>
        <p className="mb-6 max-w-2xl text-(--ink-dim)">{contributionsIntro}</p>
        <ul className="divide-y divide-(--line) border-y border-(--line)">
          {contributions.map((c) => (
            <li key={c.repo}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:gap-6"
              >
                <span className="flex flex-col gap-0.5 sm:w-80 sm:shrink-0">
                  <span className="flex items-center gap-2 text-sm font-medium text-(--ink) group-hover:text-white">
                    <Icon.github className="h-4 w-4 text-(--ink-faint)" />
                    {c.repo}
                  </span>
                  <span className="text-xs text-(--ink-faint)">{c.project}</span>
                </span>
                <span className="flex-1 text-sm text-(--ink-dim)">{c.summary}</span>
                <span className="flex items-center gap-3 text-xs tabular-nums text-(--ink-faint)">
                  ★ {c.stars}
                  <Icon.arrowUpRight className="h-4 w-4 transition-colors group-hover:text-(--ink)" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className={`${container} scroll-mt-24 py-14`}>
        <SectionHeading>About</SectionHeading>
        <div className="max-w-2xl space-y-4 text-(--ink-dim) md:text-lg md:leading-relaxed">
          <p>
            I like building software that works well and looks good, and I like
            actually shipping it.
          </p>
          <p>
            Lately that&apos;s meant a 24/7 radio station for old concert
            recordings, a couple of hackathon-winning AI projects, and a Pokémon
            collection tracker. I care a lot about pages loading fast and
            interfaces being easy to use.
          </p>
          <p>
            Outside of programming, I tinker with hardware and hang out with
            friends.
          </p>
        </div>
      </section>

      <section id="contact" className={`${container} scroll-mt-24 pt-10 pb-6`}>
        <SectionHeading>Contact</SectionHeading>
        <Contact />
      </section>
    </>
  );
}
