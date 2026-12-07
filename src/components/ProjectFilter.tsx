'use client';

import { useState, useMemo } from 'react';
import { IconArrowUpRight, IconBrandGithub } from '@tabler/icons-react';
import { PROFILE } from '@/data/portfolio';
import type { Project } from '@/data/portfolio';
import { AuraButton } from './AuraButton';
import { ProjectCard } from './ProjectCard';

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [selectedTech, setSelectedTech] = useState<string>('All');

  const allTechs = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedTech === 'All') return projects;
    return projects.filter((p) => p.tech.includes(selectedTech));
  }, [projects, selectedTech]);

  return (
    <div>
      {projects.length > 0 && (
        <div
          className="mb-8 flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter projects by technology"
        >
          {allTechs.map((tech) => (
            <AuraButton
              key={tech}
              size="sm"
              variant="outline"
              selected={selectedTech === tech}
              onClick={() => setSelectedTech(tech)}
            >
              {tech}
            </AuraButton>
          ))}
        </div>
      )}

      {filteredProjects.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      ) : (
        <div
          className="flex min-h-56 flex-col items-center justify-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-10 text-center"
          role="status"
        >
          <div className="flex flex-col items-center gap-3 text-neutral-300">
            <IconBrandGithub size={24} stroke={1.6} aria-hidden="true" />
            <p className="text-sm">
              {projects.length > 0
                ? `No projects use ${selectedTech}.`
                : 'No public repositories are available right now.'}
            </p>
          </div>
          {projects.length > 0 ? (
            <AuraButton
              size="sm"
              variant="outline"
              onClick={() => setSelectedTech('All')}
            >
              Show all projects
            </AuraButton>
          ) : (
            <AuraButton
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              size="sm"
              variant="outline"
              startIcon={<IconBrandGithub stroke={1.8} />}
              endIcon={<IconArrowUpRight stroke={1.8} />}
            >
              View GitHub
            </AuraButton>
          )}
        </div>
      )}
    </div>
  );
}