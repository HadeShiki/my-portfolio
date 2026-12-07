import { IconArrowUpRight, IconBrandGithub } from '@tabler/icons-react';
import { PROFILE } from '@/data/portfolio';
import { AuraButton } from './AuraButton';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#050505]/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#" className="font-mono text-sm font-bold tracking-wider text-white">
          HOSHI<span className="text-neutral-500">.DEV</span>
        </a>
        <div className="flex items-center gap-6 text-xs font-medium text-neutral-400">
          <a href="#work" className="transition hover:text-white">Work</a>
          <a href="#stack" className="transition hover:text-white">Stack</a>
          <AuraButton
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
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