export interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
  stars: number;
}

export interface ProjectCollection {
  projects: Project[];
  source: 'github' | 'fallback';
}

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  fork: boolean;
  language: string | null;
}

const GITHUB_USERNAME = 'HadeShiki';

const FALLBACK_PROJECTS: Project[] = [
  {
    title: 'my-portfolio',
    description: 'No description provided.',
    tech: ['TypeScript'],
    link: `https://github.com/${GITHUB_USERNAME}/my-portfolio`,
    stars: 0,
  },
  {
    title: 'RuaS',
    description: 'No description provided.',
    tech: ['Svelte'],
    link: `https://github.com/${GITHUB_USERNAME}/RuaS`,
    stars: 0,
  },
  {
    title: 'qstd',
    description: 'No description provided.',
    tech: ['C++'],
    link: `https://github.com/${GITHUB_USERNAME}/qstd`,
    stars: 0,
  },
  {
    title: 'miniz',
    description: 'compress/decompress',
    tech: ['C++'],
    link: `https://github.com/${GITHUB_USERNAME}/miniz`,
    stars: 1,
  },
  {
    title: 'objpool',
    description: 'A fixed-size object pool with an intrusive freelist',
    tech: ['C++'],
    link: `https://github.com/${GITHUB_USERNAME}/objpool`,
    stars: 1,
  },
  {
    title: 'fastalloc-stress',
    description: 'lock-free',
    tech: ['C++'],
    link: `https://github.com/${GITHUB_USERNAME}/fastalloc-stress`,
    stars: 1,
  },
];

export const PROFILE = {
  name: 'Hoshi',
  role: 'Software Engineer | C++ Developer',
  bio: 'TypeScript, C++, Rust, and Web Development Enthusiast',
  github: `https://github.com/${GITHUB_USERNAME}`,
};

function isGitHubRepo(value: unknown): value is GitHubRepo {
  if (typeof value !== 'object' || value === null) return false;

  const repo = value as Record<string, unknown>;
  return (
    typeof repo.name === 'string' &&
    (typeof repo.description === 'string' || repo.description === null) &&
    typeof repo.html_url === 'string' &&
    typeof repo.stargazers_count === 'number' &&
    typeof repo.fork === 'boolean' &&
    (typeof repo.language === 'string' || repo.language === null)
  );
}

function isGitHubRepoList(value: unknown): value is GitHubRepo[] {
  return Array.isArray(value) && value.every(isGitHubRepo);
}

function fallbackProjectCollection(): ProjectCollection {
  return { projects: FALLBACK_PROJECTS, source: 'fallback' };
}

export async function getProjects(): Promise<ProjectCollection> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
    ...(process.env.GITHUB_TOKEN && {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    }),
  };

  let response: Response;
  try {
    response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`,
      { headers }
    );
  } catch (error) {
    console.error(
      '[portfolio] GitHub request failed; using saved repository data.',
      error
    );
    return fallbackProjectCollection();
  }

  if (!response.ok) {
    console.warn(
      `[portfolio] GitHub returned HTTP ${response.status}; using saved repository data.`
    );
    return fallbackProjectCollection();
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch (error) {
    console.error(
      '[portfolio] GitHub returned invalid JSON; using saved repository data.',
      error
    );
    return fallbackProjectCollection();
  }

  if (!isGitHubRepoList(payload)) {
    console.error(
      '[portfolio] GitHub returned an unexpected repository list; using saved repository data.'
    );
    return fallbackProjectCollection();
  }

  const projects = payload
    .filter((repo) => !repo.fork && repo.name !== GITHUB_USERNAME)
    .slice(0, 6)
    .map((repo) => ({
      title: repo.name,
      description: repo.description ?? 'No description provided.',
      tech: repo.language ? [repo.language] : [],
      link: repo.html_url,
      stars: repo.stargazers_count,
    }));

  return { projects, source: 'github' };
}