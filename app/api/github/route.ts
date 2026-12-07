import type {
  ContributionDay,
  GitHubDashboardData,
  GitHubProfile,
  GitHubRepository,
} from "@/lib/github";

const username = "Rojinachhetri1";
const cacheDurationSeconds = 60 * 60;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

function parseProfile(value: unknown): GitHubProfile {
  if (
    !isRecord(value) ||
    typeof value.login !== "string" ||
    typeof value.avatar_url !== "string" ||
    typeof value.html_url !== "string" ||
    !isNonNegativeInteger(value.public_repos) ||
    !isNonNegativeInteger(value.followers) ||
    !isNonNegativeInteger(value.following)
  ) {
    throw new Error("GitHub returned an invalid profile response.");
  }

  return {
    login: value.login,
    name: typeof value.name === "string" ? value.name : null,
    avatarUrl: value.avatar_url,
    profileUrl: value.html_url,
    publicRepos: value.public_repos,
    followers: value.followers,
    following: value.following,
  };
}

function parseRepositories(value: unknown): GitHubRepository[] {
  if (!Array.isArray(value)) {
    throw new Error("GitHub returned an invalid repository response.");
  }

  return value.flatMap((repository): GitHubRepository[] => {
    if (
      !isRecord(repository) ||
      !isNonNegativeInteger(repository.id) ||
      typeof repository.name !== "string" ||
      typeof repository.html_url !== "string" ||
      !isNonNegativeInteger(repository.stargazers_count) ||
      typeof repository.updated_at !== "string" ||
      !Number.isFinite(Date.parse(repository.updated_at))
    ) {
      return [];
    }

    return [
      {
        id: repository.id,
        name: repository.name,
        url: repository.html_url,
        description:
          typeof repository.description === "string" ? repository.description : null,
        language: typeof repository.language === "string" ? repository.language : null,
        stars: repository.stargazers_count,
        updatedAt: repository.updated_at,
      },
    ];
  });
}

function parseContributions(value: unknown, year: number): {
  year: number;
  total: number;
  days: ContributionDay[];
} {
  if (!isRecord(value) || !Array.isArray(value.contributions)) {
    throw new Error("The contribution service returned invalid data.");
  }

  const days = value.contributions.flatMap((entry): ContributionDay[] => {
    if (
      !isRecord(entry) ||
      typeof entry.date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(entry.date) ||
      !isNonNegativeInteger(entry.count)
    ) {
      return [];
    }

    const level =
      typeof entry.level === "number" &&
      Number.isInteger(entry.level) &&
      entry.level >= 0 &&
      entry.level <= 4
        ? entry.level
        : entry.count === 0
          ? 0
          : entry.count < 3
            ? 1
            : entry.count < 6
              ? 2
              : entry.count < 10
                ? 3
                : 4;

    return [{ date: entry.date, count: entry.count, level }];
  });

  if (days.length === 0) {
    throw new Error("The contribution service returned no calendar data.");
  }

  const yearTotal = isRecord(value.total) ? value.total[String(year)] : undefined;
  const total =
    isNonNegativeInteger(yearTotal)
      ? yearTotal
      : days.reduce((sum, day) => sum + day.count, 0);

  return { year, total, days };
}

async function fetchGitHubJson(
  url: string,
  fetchOptions: RequestInit & { next?: { revalidate: number } },
): Promise<unknown> {
  const response = await fetch(url, {
    ...fetchOptions,
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub returned HTTP ${response.status}.`);
  }

  return response.json();
}

async function fetchContributionData(
  fetchOptions: RequestInit & { next?: { revalidate: number } },
  year: number,
) {
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=${year}`,
      fetchOptions,
    );

    if (!response.ok) {
      throw new Error(`Contribution service returned HTTP ${response.status}.`);
    }

    return parseContributions(await response.json(), year);
  } catch (error) {
    console.error("GitHub contribution data is temporarily unavailable.", error);
    return null;
  }
}

export async function GET() {
  const year = new Date().getUTCFullYear();
  const fetchOptions = { next: { revalidate: cacheDurationSeconds } };
  try {
    const [profileResponse, repositoryResponse, contributions] = await Promise.all([
      fetchGitHubJson(`https://api.github.com/users/${username}`, fetchOptions),
      fetchGitHubJson(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
        fetchOptions,
      ),
      fetchContributionData(fetchOptions, year),
    ]);

    const result: GitHubDashboardData = {
      profile: parseProfile(profileResponse),
      repositories: parseRepositories(repositoryResponse).sort(
        (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
      ),
      contributions,
    };

    return Response.json(result);
  } catch (error) {
    console.error("Unable to load public GitHub profile data.", error);
    return Response.json(
      { message: "GitHub data is temporarily unavailable. Please try again." },
      { status: 502 },
    );
  }
}
