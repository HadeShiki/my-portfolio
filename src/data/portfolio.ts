export interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
  stars: number;
}

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  fork: boolean;
  languages_url: string;
  language: string | null;
}

const GITHUB_USERNAME = 'HadeShiki';

export const PROFILE = {
  name: 'Hoshi',
  role: 'Software Engineer | C++ Developer',
  bio: 'TypeScript, C++, Rust, and Web Development Enthusiast',
  github: `https://github.com/${GITHUB_USERNAME}`,
  email: 'mailto:hoshi.dev@gmail.com',
};

export async function getProjects(): Promise<Project[]> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
    ...(process.env.GITHUB_TOKEN && {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    }),
  };

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`,
      { headers }
    );

    if (!res.ok) return [];

    const repos: GitHubRepo[] = await res.json();
    const filteredRepos = repos
      .filter((repo) => !repo.fork && repo.name !== GITHUB_USERNAME)
      .slice(0, 6);

    const projects = await Promise.all(
      filteredRepos.map(async (repo) => {
        const langRes = await fetch(repo.languages_url, { headers });
        const langData: Record<string, number> = langRes.ok
          ? await langRes.json()
          : {};
        const tech = Object.keys(langData).slice(0, 3);

        return {
          title: repo.name,
          description: repo.description ?? 'No description provided.',
          tech: tech.length > 0 ? tech : repo.language ? [repo.language] : [],
          link: repo.html_url,
          stars: repo.stargazers_count,
        };
      })
    );

    return projects;
  } catch {
    return [];
  }
}