import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";
import { GithubStats } from "@/components/GithubStats";

export const metadata: Metadata = {
  title: "About",
  description: "About Prajjval Rajput - Python developer, capabilities, experience, and open source telemetry.",
};

export default function AboutPage() {
  return (
    <AboutContent
      statsSlot={<GithubStats />}
    />
  );
}
