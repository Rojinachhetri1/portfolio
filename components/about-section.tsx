import { ArrowUpRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import Image from "next/image";

const profileDetails = [
  { label: "Education", value: "Bachelor of Computer Applications" },
  { label: "Location", value: "Nepal" },
  { label: "Interests", value: "Full-stack development · Machine learning" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-y border-line bg-highlight/50 py-16 sm:py-24"
    >
      <div className="section-wrap">
        <div className="mb-9 max-w-2xl sm:mb-12">
          <p className="eyebrow">01 / About</p>
          <h2 id="about-title" className="section-title">
            A little about me
          </h2>
        </div>

        <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div className="profile-enter">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-hover">
              Aspiring Full-Stack Developer
            </p>
            <h3 className="mt-3 text-3xl font-medium tracking-[-0.05em] text-ink sm:text-4xl">
              Rojina Chhetri
            </h3>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              I&apos;m a BCA student who loves turning thoughtful ideas into
              useful digital experiences. I&apos;m especially drawn to modern
              web technologies, building across the stack, and exploring how
              machine learning can solve practical problems.
            </p>

            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              {profileDetails.map((detail) => (
                <div
                  key={detail.label}
                  className="rounded-xl border border-line/80 bg-paper/75 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-sm"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-hover">
                    {detail.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-6 text-ink">{detail.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/rojina-chhetri-cv.txt"
                download
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-md"
              >
                <Download aria-hidden="true" size={17} />
                Download CV
              </a>
              <a
                href="https://github.com/Rojinachhetri1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-line bg-paper/75 px-5 text-sm font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent-hover"
              >
                <Github aria-hidden="true" size={17} />
                GitHub
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
              <a
                href="https://www.linkedin.com/feed/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-line bg-paper/75 px-5 text-sm font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent-hover"
              >
                <Linkedin aria-hidden="true" size={17} />
                LinkedIn
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
              <span className="inline-flex min-h-10 items-center gap-2 px-1 text-sm text-muted">
                <MapPin aria-hidden="true" size={16} />
                Nepal
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
