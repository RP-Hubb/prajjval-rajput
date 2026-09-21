import * as React from "react";
import { FaGithub } from "react-icons/fa";
import { GitBranch, Users, ArrowUpRight } from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";

interface GithubUserData {
  login: string;
  public_repos: number;
  followers: number;
  html_url: string;
}

/**
 * Fetches public GitHub profile stats for RP-Hubb.
 * Cached with ISR revalidation per nextjs-data-fetching guidelines.
 * Returns null silently if the API is down, rate-limited, or fails.
 */
async function getGithubStats(): Promise<GithubUserData | null> {
  try {
    const res = await fetch("https://api.github.com/users/RP-Hubb", {
      headers: {
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "RP-Hubb-Portfolio",
      },
      next: {
        revalidate: 3600, // ISR cache for 1 hour
      },
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();

    if (
      typeof data.public_repos !== "number" ||
      typeof data.followers !== "number"
    ) {
      return null;
    }

    return {
      login: data.login || "RP-Hubb",
      public_repos: data.public_repos,
      followers: data.followers,
      html_url: data.html_url || "https://github.com/RP-Hubb",
    };
  } catch {
    // Hide block silently on network error, timeout, or parsing failure
    return null;
  }
}

/**
 * Server Component that renders GitHub public stats with animated counters.
 * If data fetching fails, hides the block silently with zero error UI.
 */
export async function GithubStats() {
  const stats = await getGithubStats();

  if (!stats) {
    return null;
  }

  return (
    <section
      aria-labelledby="github-stats-heading"
      className="flex flex-col gap-6 border-t border-border pt-12"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <FaGithub size={22} aria-hidden="true" className="text-accent" />
          <h2 id="github-stats-heading" className="text-2xl font-serif text-foreground">
            GitHub Telemetry
          </h2>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
          <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span>SYNCED // @{stats.login}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Public Repositories Card */}
        <div className="group relative flex flex-col justify-between bg-card border-2 border-border p-6 hover:border-accent transition-colors">
          <div className="flex items-center justify-between gap-2 text-muted mb-4">
            <span className="font-mono text-xs uppercase tracking-wider font-bold">
              Public Repositories
            </span>
            <GitBranch size={16} aria-hidden="true" className="text-accent" />
          </div>
          <div className="flex items-baseline gap-2">
            <AnimatedCounter
              value={stats.public_repos}
              className="text-4xl sm:text-5xl text-foreground font-extrabold tracking-tight"
            />
            <span className="font-mono text-xs text-muted uppercase">repos</span>
          </div>
          <p className="font-mono text-xs text-muted mt-3">
            Open-source pipelines, tools, and algorithms.
          </p>
        </div>

        {/* Followers Card */}
        <div className="group relative flex flex-col justify-between bg-card border-2 border-border p-6 hover:border-accent transition-colors">
          <div className="flex items-center justify-between gap-2 text-muted mb-4">
            <span className="font-mono text-xs uppercase tracking-wider font-bold">
              Followers
            </span>
            <Users size={16} aria-hidden="true" className="text-accent" />
          </div>
          <div className="flex items-baseline gap-2">
            <AnimatedCounter
              value={stats.followers}
              className="text-4xl sm:text-5xl text-foreground font-extrabold tracking-tight"
            />
            <span className="font-mono text-xs text-muted uppercase">community</span>
          </div>
          <p className="font-mono text-xs text-muted mt-3">
            Collaborators and developers following updates.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end">
        <a
          href={stats.html_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${stats.login} on GitHub (opens in new tab)`}
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-bold text-muted hover:text-accent transition-colors"
        >
          <span>Explore GitHub Profile</span>
          <ArrowUpRight
            size={14}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </section>
  );
}
