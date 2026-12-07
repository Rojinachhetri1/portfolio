import { ArrowDownRight, Download, Github, Linkedin, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="section-wrap grid min-h-[calc(100svh-4.25rem)] items-start gap-10 pb-16 pt-4 sm:pt-6 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-12 md:pb-20 md:pt-8"
    >
      <div className="pt-0 md:pt-0">
        <p className="eyebrow">Hello, I&apos;m Rojina Chhetri</p>
        <h1
          id="hero-title"
          className="mt-5 max-w-3xl text-3xl font-medium leading-[1.08] tracking-[-0.05em] sm:text-4xl lg:text-5xl"
        >
          Building Digital Experiences Through Creativity and Technology.
        </h1>
        <p className="mt-5 text-sm font-medium tracking-wide text-accent">
          BCA Student <span className="px-2 text-line">/</span> Aspiring Software Developer
        </p>
        <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
          I&apos;m a BCA student and aspiring software developer passionate about
          web development, machine learning, and creating practical digital
          solutions. I enjoy turning ideas into functional and user-friendly
          applications.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            href="#projects"
            className="inline-flex min-h-12 items-center gap-3 rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            View My Projects <ArrowDownRight aria-hidden="true" size={17} />
          </Link>
          <Link
            href="/rojina-chhetri-cv.txt"
            download
            className="inline-flex min-h-12 items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent-hover"
          >
            Download CV <Download aria-hidden="true" size={16} />
          </Link>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
          <a
            className="inline-flex min-h-10 items-center gap-2 transition-colors hover:text-accent-hover"
            href="https://github.com/Rojinachhetri1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <Github aria-hidden="true" size={17} /> GitHub
          </a>
          <a
            className="inline-flex min-h-10 items-center gap-2 transition-colors hover:text-accent-hover"
            href="https://www.linkedin.com/feed/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin aria-hidden="true" size={17} /> LinkedIn
          </a>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-md md:max-w-none">
        <div
          aria-hidden="true"
          className="absolute -inset-3 rotate-3 rounded-[2rem] border border-accent/20 bg-highlight/70"
        />
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line bg-paper shadow-xl shadow-ink/10">
          <Image
            src="/rojina-chhetri-photo.jpg"
            alt="Portrait of Rojina Chhetri"
            fill
            sizes="(max-width: 768px) 85vw, 38vw"
            className="object-cover"
            priority
          />
          <Plus
            aria-hidden="true"
            size={30}
            strokeWidth={2}
            className="absolute left-6 top-24 text-cyan-300 drop-shadow-sm"
          />
        </div>
        <div className="absolute -bottom-4 left-4 rounded-xl border border-line bg-paper/95 px-4 py-3 shadow-lg backdrop-blur sm:left-6">
          <p className="text-xs font-semibold uppercase tracking-[0.13em] text-accent-hover">
            Learning by building
          </p>
          <p className="mt-1 text-sm text-ink">Web · Software · ML</p>
        </div>
      </div>
    </section>
  );
}
