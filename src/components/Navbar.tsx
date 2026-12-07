import { IconArrowUpRight, IconBrandGithub } from '@tabler/icons-react';
import { PROFILE } from '@/data/portfolio';
import { AuraButton } from './AuraButton';

export function Navbar() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="site-nav-inner">
        <a href="#top" className="brand-mark" aria-label="Hoshi portfolio home">
          HOSHI<span>.DEV</span>
        </a>

        <div className="site-nav-links">
          <a href="#work" className="site-nav-link">
            Work
          </a>
          <a href="#stack" className="site-nav-link">
            Stack
          </a>
          <AuraButton
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
            variant="outline"
            startIcon={<IconBrandGithub stroke={1.8} />}
            endIcon={<IconArrowUpRight stroke={1.8} />}
          >
            GitHub
          </AuraButton>
        </div>
      </div>
    </nav>
  );
}