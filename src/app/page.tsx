import { IconArrowDownRight } from '@tabler/icons-react';
import { AuraButton } from '@/components/AuraButton';
import { Navbar } from '@/components/Navbar';
import { ProjectFilter } from '@/components/ProjectFilter';
import { ScrollMotion } from '@/components/ScrollMotion';
import { TechStackGroup } from '@/components/TechStackGroup';
import { PROFILE, getProjects } from '@/data/portfolio';

const TECH_STACK = [
  { category: 'Core Systems', items: ['C++', 'Rust'] },
  {
    category: 'Web & Runtime',
    items: ['TypeScript', 'Next.js', 'Astro', 'React', 'Svelte', 'Bun', 'yarn'],
  },
  { category: 'Architecture', items: ['Tailwind CSS'] },
];

const PUBLIC_ASSET_BASE_PATH =
  process.env.NODE_ENV === 'production' ? '/my-portfolio' : '';

export default async function Home() {
  const projectCollection = await getProjects();

  return (
    <div className="site-shell">
      <Navbar />
      <ScrollMotion />

      <main className="portfolio-main">
        <section id="top" className="hero-section">
          <div
            className="hero-scene"
            style={{
              backgroundImage: `url("${PUBLIC_ASSET_BASE_PATH}/blackhole.webp")`,
            }}
            aria-hidden="true"
          />
          <div className="hero-shade" aria-hidden="true" />

          <div className="hero-copy">
            <h1 className="hero-title">{PROFILE.name}</h1>
            <p className="hero-role">{PROFILE.role}</p>
            <p className="hero-bio">{PROFILE.bio}</p>

            <p className="hero-status">
              <span className="status-indicator" aria-hidden="true" />
              Available for Architecture &amp; Development
            </p>

            <div className="hero-actions">
              <AuraButton
                href="#work"
                endIcon={<IconArrowDownRight stroke={1.8} />}
              >
                Explore repositories
              </AuraButton>
            </div>
          </div>
        </section>

        <section id="stack" className="portfolio-section">
          <div className="section-heading" data-scroll-reveal>
            <h2>Technical stack</h2>
            <p>Languages, frameworks, and tools used across my work.</p>
          </div>
          <div className="tech-stack-grid">
            {TECH_STACK.map((group) => (
              <TechStackGroup key={group.category} group={group} />
            ))}
          </div>
        </section>

        <section id="work" className="portfolio-section">
          <div className="section-heading" data-scroll-reveal>
            <h2>Selected work</h2>
            <p>Open-source repositories from GitHub.</p>
          </div>
          <ProjectFilter
            projects={projectCollection.projects}
            source={projectCollection.source}
          />
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · Built with Next.js
            &amp; Bun
          </p>
          <div className="site-footer-links">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
