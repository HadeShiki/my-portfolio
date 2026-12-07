import { TechBadge } from './TechBadge';
import styles from './TechStackGroup.module.css';

interface TechStackGroupProps {
  group: {
    category: string;
    items: string[];
  };
}

export function TechStackGroup({ group }: TechStackGroupProps) {
  return (
    <section className={styles.group} aria-label={group.category}>
      <h3 className={styles.heading}>{group.category}</h3>
      <div className={styles.badges}>
        {group.items.map((item) => (
          <TechBadge key={item} name={item} size="md" />
        ))}
      </div>
    </section>
  );
}
