import { IconArrowUpRight, IconStar } from '@tabler/icons-react';
import type { Project } from '@/data/portfolio';
import { usePointerTilt } from '@/hooks/usePointerTilt';
import { TechBadge } from './TechBadge';
import styles from './ProjectCard.module.css';

export function ProjectCard({ project }: { project: Project }) {
  const pointerTilt = usePointerTilt(8);

  return (
    <a
      {...pointerTilt}
      className={styles.card}
      href={project.link}
      target="_blank"
      rel="noreferrer"
    >
      <div className={styles.heading}>
        <h3 className={styles.title}>{project.title}</h3>
        <div className={styles.meta}>
          {project.stars > 0 && (
            <span className={styles.stars}>
              <IconStar size={15} stroke={1.8} aria-hidden="true" />
              <span>{project.stars}</span>
            </span>
          )}
          <IconArrowUpRight className={styles.arrow} size={19} aria-hidden="true" />
        </div>
      </div>

      <p className={styles.description}>{project.description}</p>

      {project.tech.length > 0 && (
        <div className={styles.technologies}>
          {project.tech.map((technology) => (
            <TechBadge key={technology} name={technology} size="sm" />
          ))}
        </div>
      )}
    </a>
  );
}
