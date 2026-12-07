'use client';

import { useState, useMemo } from 'react';
import { IconArrowUpRight, IconBrandGithub } from '@tabler/icons-react';
import { PROFILE } from '@/data/portfolio';
import type { Project, ProjectCollection } from '@/data/portfolio';
import { AuraButton } from './AuraButton';
import { ProjectCard } from './ProjectCard';

export function ProjectFilter({
  projects,
  source,
}: {
  projects: Project[];
  source: ProjectCollection['source'];
}) {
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
      {source === 'fallback' && (
        <p className="project-notice" role="status">
          Live project data is temporarily unavailable. Showing the saved
          repository list.
        </p>
      )}

      {projects.length > 0 && (
        <div
          className="project-filters"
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
        <div className="project-list">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      ) : (
        <div className="project-empty" role="status">
          <div className="project-empty-content">
            <IconBrandGithub size={24} stroke={1.6} aria-hidden="true" />
            <p>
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