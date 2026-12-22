import { notFound } from "next/navigation";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { ArrowLeft, ExternalLink, Terminal } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import type { Metadata } from "next";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return projects.map((p) => ({
    id: p.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Case Study`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24 max-w-5xl">
      {/* Back to Work Link */}
      <Link
        href="/work"
        className="inline-flex items-center gap-2 text-sm font-mono text-muted hover:text-foreground transition-colors mb-10"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Back to Work</span>
      </Link>

      {/* Header Info */}
      <div className="flex flex-col gap-6 border-b-2 border-border pb-10">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-accent border border-accent/30 bg-accent/10 px-2.5 py-1">
            {project.category}
          </span>
          {project.demoUrl && (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              LIVE DEPLOYMENT
            </span>
          )}
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-extrabold uppercase tracking-tight text-foreground leading-[1.05]">
          {project.title}
        </h1>

        <p className="text-lg sm:text-xl text-muted font-mono leading-relaxed max-w-3xl">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono font-bold bg-muted/10 text-foreground px-3 py-1.5 border border-border"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-4 pt-4">
          {project.github && (
            <Button asChild variant="outline">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} repository on GitHub (opens in new tab)`}
              >
                <FaGithub size={16} aria-hidden="true" className="mr-2" />
                <span>View Repository</span>
              </a>
            </Button>
          )}

          {project.demoUrl && (
            <Button asChild>
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live demo of ${project.title} (opens in new tab)`}
              >
                <span>Launch Live Demo</span>
                <ExternalLink size={16} aria-hidden="true" className="ml-2" />
              </a>
            </Button>
          )}
        </div>
      </div>

      {/* Hero Visual / Mockup */}
      {project.heroImage && (
        <div className="mt-12 flex flex-col gap-2">
          <div className="flex items-center justify-between border-2 border-b-0 border-border bg-card px-4 py-2 text-xs font-mono text-muted">
            <span className="flex items-center gap-2">
              <Terminal size={14} aria-hidden="true" className="text-accent" />
              <span>INTERFACE CAPTURE // {project.id.toUpperCase()}</span>
            </span>
            <span className="hidden sm:inline text-[11px] uppercase tracking-wider">
              HIGH-FIDELITY SPECIFICATION
            </span>
          </div>
          <div className="relative aspect-video w-full overflow-hidden border-2 border-border bg-black shadow-[4px_4px_0px_0px_var(--color-border)]">
            <Image
              src={project.heroImage}
              alt={`${project.title} Technical Interface Preview`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        </div>
      )}

      {/* Stat Strip */}
      {project.stats && project.stats.length > 0 && (
        <section aria-label="Project Statistics" className="my-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {project.stats.map((stat) => (
              <div
                key={stat.label}
                className="group relative flex flex-col justify-between bg-card border-2 border-border p-5 hover:border-accent transition-colors shadow-[2px_2px_0px_0px_var(--color-border)]"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted font-bold mb-3">
                  {stat.label}
                </span>
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight tabular-nums">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Callout Notice (if defined) */}
      {project.callout && (
        <div className="my-8 p-5 bg-card border-l-4 border-accent border-y border-r border-border font-mono text-xs sm:text-sm text-muted leading-relaxed">
          <strong className="text-foreground uppercase tracking-wider block mb-1">
            Clinical Scope Note:
          </strong>
          {project.callout.text}
        </div>
      )}

      {/* Structured Narrative Content */}
      {project.sections && project.sections.length > 0 ? (
        <div className="flex flex-col gap-12 mt-12">
          {project.sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-4 border-t border-border pt-8">
              <h2 className="text-2xl sm:text-3xl font-serif font-medium text-foreground tracking-tight">
                {section.title}
              </h2>
              <p className="text-muted leading-relaxed font-mono text-sm sm:text-base">
                {section.content}
              </p>

              {section.bullets && section.bullets.length > 0 && (
                <div className="grid grid-cols-1 gap-4 mt-2">
                  {section.bullets.map((bullet) => (
                    <div
                      key={bullet.label}
                      className="bg-card border-2 border-border p-5 hover:border-accent/60 transition-colors"
                    >
                      <div className="font-mono text-xs font-bold uppercase tracking-wider text-accent mb-1.5">
                        {bullet.label}
                      </div>
                      <p className="font-mono text-xs sm:text-sm text-muted leading-relaxed">
                        {bullet.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      ) : (
        <div className="prose prose-lg prose-neutral dark:prose-invert max-w-none mt-12">
          <p>{project.description}</p>
          <p>Explore the repository on GitHub for full implementation details.</p>
        </div>
      )}

      {/* Embedded Live Demo Iframe (if demoUrl is set) */}
      {project.demoUrl && (
        <section aria-labelledby="live-demo-heading" className="mt-16 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-2 border-b-0 border-border bg-card px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-accent font-bold">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span id="live-demo-heading">LIVE SANDBOX</span>
              </span>
              <span className="text-border font-mono">|</span>
              <span className="font-mono text-xs text-muted truncate max-w-[260px] sm:max-w-sm">
                {project.demoUrl}
              </span>
            </div>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo in a new tab`}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-muted hover:text-accent transition-colors self-end sm:self-auto"
            >
              <span>Open in new tab</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="relative w-full border-2 border-border bg-black shadow-[4px_4px_0px_0px_var(--color-border)]">
            <iframe
              src={project.demoUrl}
              title={`${project.title} Live Application Sandbox`}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              className="w-full h-[540px] sm:h-[640px] border-none bg-background"
            />
          </div>

          <div className="flex items-center justify-between border-2 border-t-0 border-border bg-card px-4 py-2.5 text-xs font-mono text-muted">
            <span>Embedded execution sandbox</span>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline hover:text-white transition-colors"
            >
              Direct Link ↗
            </a>
          </div>
        </section>
      )}
    </article>
  );
}
