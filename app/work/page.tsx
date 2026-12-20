import type { Metadata } from "next";
import { WorkGallery } from "@/components/WorkGallery";
import { BackLink } from "@/components/BackLink";
import { Header } from "@/components/Header";
import { DevelopmentWorkRow } from "@/components/DevelopmentWorkRow";
import { PageShell } from "@/components/PageShell";
import { SectionHead } from "@/components/SectionHead";
import { developmentWork } from "@/lib/developmentWork";
import { projectGalleries } from "@/lib/projectGalleries";

const project = projectGalleries.other;

export const metadata: Metadata = {
  title: `${project.title} | Paul Larkin`,
  description: project.description,
};

export default function Work() {
  return (
    <PageShell className="py-32 sm:items-start">
      <BackLink />

      <Header title={project.title}>
        <p className="mt-4 max-w-2xl text-base leading-relaxed">
          {project.description}
        </p>
      </Header>

      <section className="mb-20 w-full">
        <SectionHead label="Development" />
        <div className="pt-3.5">
          <DevelopmentWorkRow items={developmentWork} />
        </div>
      </section>

      <section className="w-full">
        <SectionHead label="Design" />
        <div className="pt-3.5">
          <WorkGallery items={project.items} preloadFirst={false} />
        </div>
      </section>
    </PageShell>
  );
}
