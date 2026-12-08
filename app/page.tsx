import Link from "next/link";
import { Header } from "@/components/Header";
import { WritingList } from "@/components/WritingList";
import { EmailIcon } from "@/components/icons/EmailIcon";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { OperaIcon } from "@/components/icons/OperaIcon";
import { PlaneIcon } from "@/components/icons/PlaneIcon";
import { siteConfig } from "@/lib/site";
import { projects } from "@/lib/projects";
import { curatedWorkList } from "@/lib/curatedWorkList";
import { ProjectGrid } from "@/components/ProjectGrid";
import { PageShell } from "@/components/PageShell";
import { CuratedWorkList } from "@/components/CuratedWorkList";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  return (
    <PageShell className="py-30 sm:items-start">
      <Header title={siteConfig.name} subtitle={siteConfig.role} />
      <section className="mb-24">
        <p className="mb-4 text-text">
          Currently at{" "}
          <a
            href={siteConfig.nowAtUrl}
            target="_blank"
            className="group whitespace-nowrap font-semibold text-text underline decoration-border underline-offset-4 transition-colors hover:decoration-text"
          >
            <OperaIcon className="ml-0.5 mr-1 inline-block size-3.5 align-[-0.125em] transition-colors group-hover:text-[#FF1B2D]" />
            {siteConfig.nowAt}
          </a>{" "}
          {siteConfig.product}{" "}
          {
            "I work across design and code to make complex products easier to use and easier to build."
          }
        </p>
        <p className="text-text">
          Read more{" "}
          <Link
            href="/about"
            className="font-semibold text-text underline decoration-border underline-offset-4 transition-colors hover:decoration-text"
          >
            about me
          </Link>
          {", contact me by "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="whitespace-nowrap font-semibold text-text underline decoration-border underline-offset-4 transition-colors hover:decoration-text"
          >
            <EmailIcon className="mr-1 inline-block size-4 align-middle" />
            email
          </a>
          {", or see my code on "}
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="whitespace-nowrap font-semibold text-text underline decoration-border underline-offset-4 transition-colors hover:decoration-text"
          >
            <GithubIcon className="mr-1 inline-block size-4 align-middle" />
            GitHub
          </a>
          {"."}
        </p>
      </section>
      <CuratedWorkList items={curatedWorkList} />
      <WritingList notes={getAllPosts().slice(0, 1)} />
      <ProjectGrid items={projects} />
    </PageShell>
  );
}
