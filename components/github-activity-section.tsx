"use client";

import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CircleAlert,
  Github,
  RefreshCw,
  Star,
  UserRound,
  UsersRound,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type {
  ContributionDay,
  GitHubDashboardData,
  GitHubRepository,
} from "@/lib/github";

const refreshIntervalMs = 60 * 60 * 1000;
const languageColors: Record<string, string> = {
  "C#": "#178600",
  CSS: "#663399",
  HTML: "#e34c26",
  Java: "#b07219",
  JavaScript: "#f1e05a",
  "Jupyter Notebook": "#da5b0b",
  PHP: "#4f5d95",
  Python: "#3572a5",
  TypeScript: "#3178c6",
};

function groupByWeek(days: ContributionDay[]) {
  const weeks: (ContributionDay | null)[][] = [];
  let week: (ContributionDay | null)[] = [];

  if (days.length > 0) {
    const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    week = Array.from({ length: firstWeekday }, () => null);
  }

  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }

  if (week.length > 0) {
    weeks.push([...week, ...Array.from({ length: 7 - week.length }, () => null)]);
  }

  return weeks;
}

function formatUpdatedDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function getLanguageColor(language: string | null) {
  return language ? languageColors[language] || "#94a3b8" : "#94a3b8";
}

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number | string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 transition duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07] sm:p-4">
      <div className="flex items-center justify-between gap-3 text-white/65">
        <span className="text-xs font-medium leading-5 sm:text-sm">{label}</span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] text-cyan-200">
          {icon}
        </span>
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-[1.75rem]">
        {typeof value === "number" ? value.toLocaleString() : value}
      </p>
    </div>
  );
}

function ContributionCalendar({
  contributions,
}: {
  contributions: NonNullable<GitHubDashboardData["contributions"]>;
}) {
  const weeks = groupByWeek(contributions.days);

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.045] p-4 sm:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-2xl font-semibold tracking-tight text-white">
            {contributions.total.toLocaleString()}
          </p>
          <p className="mt-1 text-sm text-white/60">
            public contributions in {contributions.year}
          </p>
        </div>
        <span className="inline-flex items-center gap-2 text-xs text-white/50">
          <CalendarDays aria-hidden="true" size={15} />
          Contribution activity
        </span>
      </div>

      <div className="mt-4 overflow-x-auto pb-1">
        <div
          role="grid"
          aria-label={`Contribution calendar showing ${contributions.total} public contributions in ${contributions.year}`}
          className="mx-auto grid w-max grid-flow-col grid-rows-7 gap-[3px]"
        >
          {weeks.flatMap((week, weekIndex) =>
            week.map((day, dayIndex) =>
              day ? (
                <div
                  key={day.date}
                  role="gridcell"
                  aria-label={`${day.count} contributions on ${formatUpdatedDate(day.date)}`}
                  title={`${day.count} contributions on ${formatUpdatedDate(day.date)}`}
                  className={`contribution-square contribution-level-${day.level}`}
                />
              ) : (
                <div
                  key={`empty-${weekIndex}-${dayIndex}`}
                  role="presentation"
                  className="h-[11px] w-[11px]"
                />
              ),
            ),
          )}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3 text-[11px] text-white/45">
        <span>Less</span>
        <div aria-hidden="true" className="flex items-center gap-[3px]">
          {[0, 1, 2, 3, 4].map((level) => (
            <span
              key={level}
              className={`contribution-square contribution-level-${level}`}
            />
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  );
}

function RepositoryCard({ repository }: { repository: GitHubRepository }) {
  return (
    <a
      href={repository.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-28 flex-col rounded-xl border border-white/10 bg-white/[0.04] p-3 transition duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 sm:p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <h4 className="break-all font-semibold text-white transition-colors group-hover:text-[#b7d9bb]">
          {repository.name}
        </h4>
        <ArrowUpRight
          aria-hidden="true"
          size={16}
          className="shrink-0 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </div>
      <p className="mt-1 line-clamp-2 flex-1 text-sm leading-5 text-white/55">
        {repository.description || "No description provided."}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/55">
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: getLanguageColor(repository.language) }}
          />
          {repository.language || "Language not specified"}
        </span>
        <span className="inline-flex items-center gap-1">
          <Star aria-hidden="true" size={13} />
          {repository.stars.toLocaleString()}
        </span>
        <time dateTime={repository.updatedAt}>
          Updated {formatUpdatedDate(repository.updatedAt)}
        </time>
      </div>
    </a>
  );
}

export function GitHubActivitySection() {
  const [data, setData] = useState<GitHubDashboardData | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshRequest, setRefreshRequest] = useState(0);
  const hasData = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(!hasData.current);
    setIsRefreshing(hasData.current);
    setError("");

    async function loadDashboard() {
      try {
        const response = await fetch("/api/github", {
          cache: "no-cache",
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error("GitHub data is temporarily unavailable. Please try again.");
        }

        const result = (await response.json()) as GitHubDashboardData;
        if (!controller.signal.aborted) {
          setData(result);
          hasData.current = true;
        }
      } catch (loadError) {
        if (controller.signal.aborted) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load GitHub data. Please try again.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
          setIsRefreshing(false);
        }
      }
    }

    void loadDashboard();
    const interval = window.setInterval(
      () => setRefreshRequest((request) => request + 1),
      refreshIntervalMs,
    );

    return () => {
      controller.abort();
      window.clearInterval(interval);
    };
  }, [refreshRequest]);

  const profile = data?.profile;

  return (
    <section
      id="github"
      aria-labelledby="github-title"
      className="section-wrap max-w-5xl py-8 sm:py-12"
    >
      <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">02 / Open source</p>
          <h2 id="github-title" className="section-title">
            GitHub activity
          </h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-muted">
          A live look at my public repositories and contribution activity, fetched
          from GitHub and refreshed hourly.
        </p>
      </div>

      <div className="overflow-hidden rounded-[1.5rem] bg-[linear-gradient(135deg,#14202a_0%,#1d2c31_52%,#202b28_100%)] p-4 shadow-xl shadow-ink/10 sm:rounded-[1.75rem] sm:p-4 lg:p-5">
        {isLoading ? (
          <div
            className="space-y-4"
            role="status"
            aria-label="Loading GitHub activity"
          >
            <div className="h-14 animate-pulse rounded-xl bg-white/[0.08]" />
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-20 animate-pulse rounded-xl bg-white/[0.08]"
                />
              ))}
            </div>
            <span className="sr-only">Loading GitHub profile and repositories…</span>
          </div>
        ) : error && !data ? (
          <div
            className="flex flex-col items-start gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-white sm:flex-row sm:items-center sm:justify-between"
            role="alert"
          >
            <p className="inline-flex items-start gap-3 text-sm leading-6 text-white/75">
              <CircleAlert aria-hidden="true" className="mt-0.5 shrink-0" size={18} />
              {error}
            </p>
            <button
              type="button"
              onClick={() => setRefreshRequest((request) => request + 1)}
              className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-white/15 px-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <RefreshCw aria-hidden="true" size={15} />
              Try again
            </button>
          </div>
        ) : profile ? (
          <div className="space-y-3">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-center gap-3">
                <Image
                  src={profile.avatarUrl}
                  alt={`${profile.login}'s GitHub avatar`}
                  width={56}
                  height={56}
                  unoptimized
                  className="h-12 w-12 rounded-full border-2 border-white/15 shadow-md shadow-black/20 sm:h-14 sm:w-14"
                />
                <div className="min-w-0">
                  <p className="truncate text-lg font-semibold tracking-tight text-white sm:text-xl">
                    {profile.name || profile.login}
                  </p>
                  <a
                    href={profile.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
                  >
                    <Github aria-hidden="true" size={14} />
                    @{profile.login}
                    <ArrowUpRight aria-hidden="true" size={13} />
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRefreshRequest((request) => request + 1)}
                  disabled={isRefreshing}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.035] px-3 text-sm font-medium text-white/80 transition duration-200 hover:border-white/25 hover:bg-white/10 disabled:cursor-wait disabled:opacity-60"
                >
                  <RefreshCw
                    aria-hidden="true"
                    size={15}
                    className={isRefreshing ? "animate-spin" : ""}
                  />
                  {isRefreshing ? "Refreshing…" : "Refresh"}
                </button>
                <a
                  href={profile.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-white px-3 text-sm font-semibold text-ink shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-highlight"
                >
                  <Github aria-hidden="true" size={17} />
                  View GitHub Profile
                  <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              </div>
            </div>

            {error ? (
              <p className="rounded-lg border border-amber-200/20 bg-amber-100/5 px-4 py-3 text-sm text-amber-100/80" role="status">
                Could not refresh the latest data. Showing the last available results.
              </p>
            ) : null}

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <StatCard
                label="Public repositories"
                value={profile.publicRepos}
                icon={<BookOpen aria-hidden="true" size={16} />}
              />
              <StatCard
                label="Followers"
                value={profile.followers}
                icon={<UsersRound aria-hidden="true" size={16} />}
              />
              <StatCard
                label="Following"
                value={profile.following}
                icon={<UserRound aria-hidden="true" size={16} />}
              />
              <StatCard
                label="Contributions this year"
                value={data.contributions?.total ?? "—"}
                icon={<CalendarDays aria-hidden="true" size={16} />}
              />
            </div>

            {data.contributions ? (
              <ContributionCalendar contributions={data.contributions} />
            ) : (
              <div
                className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-white/65 sm:p-5"
                role="status"
              >
                Contribution activity is temporarily unavailable. The profile and
                repository details below are still live from GitHub.
              </div>
            )}

            <div>
              <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-white sm:text-lg">
                    Recently updated repositories
                  </h3>
                  <p className="mt-1 text-sm text-white/50">
                    Latest public projects, sorted by update time
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-xs text-white/45">
                    Showing {Math.min(data.repositories.length, 6)} of{" "}
                    {profile.publicRepos} public repositories
                  </span>
                  <a
                    href={`${profile.profileUrl}?tab=repositories`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-8 items-center gap-1 text-xs font-medium text-cyan-200 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
                  >
                    View all repositories
                    <ArrowUpRight aria-hidden="true" size={13} />
                  </a>
                </div>
              </div>

              {data.repositories.length > 0 ? (
                <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                  {data.repositories.slice(0, 6).map((repository) => (
                    <RepositoryCard key={repository.id} repository={repository} />
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-white/10 bg-white/[0.04] p-5 text-sm text-white/60">
                  No public repositories were returned by GitHub.
                </p>
              )}
            </div>
          </div>
        ) : null}
      </div>
      <p className="mt-3 text-xs leading-5 text-muted">
        Repository and profile details come from the GitHub REST API. The
        contribution calendar is provided by a public GitHub contribution-data
        service.
      </p>
    </section>
  );
}
