import Image from "next/image";
import { IconArrowDownRight, IconMail } from "@tabler/icons-react";
import { PROFILE, getProjects } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { AuraButton } from "@/components/AuraButton";
import { ProjectFilter } from "@/components/ProjectFilter";
import { TechStackGroup } from "@/components/TechStackGroup";
import { UnicornAura } from "@/components/UnicornAura";

const TECH_STACK = [
  { category: "Core Systems", items: ["C++", "Rust"] },
  {
    category: "Web & Runtime",
    items: ["TypeScript", "Next.js", "Astro", "React", "Svelte", "Bun", "yarn"],
  },
  { category: "Architecture", items: ["Tailwind CSS"] },
];

export default async function Home() {
  const projects = await getProjects();

  return (
    <div className="relative min-h-screen bg-black text-[#f5f5f5] selection:bg-white selection:text-black">
      {/* Ambient Black Hole Fixed Background */}
      <div className="blackhole-scene pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden">
        <UnicornAura />
        <div className="blackhole-orbit relative h-[550px] w-[550px] opacity-40 mix-blend-screen sm:h-[750px] sm:w-[750px]">
          <Image
            src="/blackhole.jpg"
            alt="Event Horizon"
            fill
            className="blackhole-core object-contain"
            priority
          />
        </div>
        <div className="blackhole-horizon absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <main className="mx-auto max-w-5xl px-6">
          {/* Hero Section */}
          <section className="hero-stage flex min-h-[75vh] flex-col items-center justify-center py-20 text-center">
            <div className="glass-panel mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-mono text-neutral-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              System Online — Available for Architecture & Dev
            </div>

            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
              {PROFILE.name}
            </h1>

            <p className="mt-4 font-mono text-sm tracking-wide text-neutral-300 sm:text-base">
              {PROFILE.role}
            </p>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-400 sm:text-base">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <AuraButton
                href="#work"
                endIcon={<IconArrowDownRight stroke={1.8} />}
              >
                Explore Repositories
              </AuraButton>
              <AuraButton
                href={PROFILE.email}
                variant="outline"
                startIcon={<IconMail stroke={1.8} />}
              >
                Get in Touch
              </AuraButton>
            </div>
          </section>

          {/* Tech Stack Grid */}
          <section id="stack" className="py-16">
            <h2 className="mb-8 text-center font-mono text-xs uppercase tracking-[0.25em] text-neutral-500">
              Technical Arsenal
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {TECH_STACK.map((group) => (
                <TechStackGroup key={group.category} group={group} />
              ))}
            </div>
          </section>

          {/* Repositories Section */}
          <section id="work" className="py-16">
            <div className="mb-8 flex flex-col items-center text-center">
              <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500">
                Selected Works
              </h2>
              <p className="mt-2 text-2xl font-bold tracking-tight text-white">
                Open Source
              </p>
            </div>
            <ProjectFilter projects={projects} />
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-20 border-t border-white/[0.06] py-10 text-center text-xs text-neutral-500">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} — Engineered with
            Next.js, Bun & Tailwind CSS
          </p>
          <div className="mt-3 flex justify-center gap-5 font-mono">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              GitHub
            </a>
            <a href={PROFILE.email} className="transition hover:text-white">
              Email
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
