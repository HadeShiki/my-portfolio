import Image from 'next/image';
import { PROFILE } from '@/data/portfolio';

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-neutral-900/40 border border-neutral-800/80 p-8 sm:p-12 mb-12">
      {/* Background Glow Effect */}
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
        {/* Black Hole Image Avatar / Visual */}
        <div className="relative group shrink-0">
          <div className="absolute -inset-0.5 rounded-2xl bg-white/15 opacity-30 blur group-hover:opacity-60 transition duration-500" />
          <div className="relative h-36 w-36 sm:h-44 sm:w-44 overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
            <Image
              src="/blackhole.jpg"
              alt="Hoshi Portfolio Visual"
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              priority
            />
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex-1 text-center md:text-left">
          <div className="badge badge-neutral mb-3 text-xs font-mono">Status: Online</div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {PROFILE.name}
          </h1>
            <p className="mt-1 text-sm sm:text-base font-medium text-amber-200">
            {PROFILE.role}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-400 max-w-xl">
            {PROFILE.bio}
          </p>

          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4 text-sm">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-outline border-neutral-700 text-neutral-200 hover:bg-neutral-800 hover:border-neutral-600"
            >
              GitHub ↗
            </a>
            <a
              href={PROFILE.email}
              className="btn btn-sm btn-neutral bg-neutral-800 text-neutral-100 hover:bg-neutral-700 border-none"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}