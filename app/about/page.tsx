import type { Metadata } from "next";
import { SectionHead } from "@/components/SectionHead";
import { PhotoGrid } from "@/components/PhotoGrid";
import { PageShell } from "@/components/PageShell";
import { Header } from "@/components/Header";
import { InfoCard } from "@/components/InfoCard";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | Paul Larkin",
  description:
    "I'm Paul, Irish, living in Sweden. I'm a designer and developer inspired by purposeful design, with a great love for simplicity.",
};

export default function About() {
  return (
    <PageShell className="py-32 sm:items-start">
      <section className="mb-24 w-full">
        <Header title="About" />

        <div className="space-y-6 font-medium text-base leading-relaxed">
          <p>
            I&apos;m Paul, Irish, living in Sweden. I&apos;m a designer and
            developer inspired by purposeful design, with a great love for
            simplicity.
          </p>

          <p>
            Right now I&apos;m a UI engineer at Opera, working primarily on
            MiniPay. More recently, I&apos;ve focused on bringing design and
            engineering closer together — working across teams, shipping product
            interfaces, prototyping new ideas, contributing to design systems
            and building internal tools that help teams make decisions.
          </p>

          <p>
            Before that, I was a chef until returning to education, where I fell
            into a cybersecurity rabbit hole and thought I might become a
            malware analyst. That was until COVID, when I reconnected with
            design and interned as a software engineer at Salt Communications,
            combining all three worlds.
          </p>

          <p>
            On the side, I co-founded ElevateNI student conference with friends,
            have been featured by Adobe, and I&apos;m gradually open-sourcing
            some of my projects.
          </p>

          <p>Thanks for stopping by. Always happy to chat.</p>
        </div>

        <PhotoGrid />
      </section>

      <section className="w-full">
        <SectionHead label="Extra Bits" />

        <div className="pt-3.5">
          <InfoCard
            groups={[
              {
                heading: "Featured",
                items: [
                  {
                    label: "Site",
                    links: [
                      {
                        title: "Dead Simple Sites",
                        href: "https://deadsimplesites.com",
                      },
                      { title: "Goatfolios", href: "https://goatfolios.com" },
                    ],
                  },
                  { label: "Work", title: "Adobe Live" },
                ],
              },
              {
                heading: "Socials",
                items: [
                    {
                    label: "Email",
                    title: siteConfig.email,
                    href: `mailto:${siteConfig.email}`,
                  },
                  {
                    label: "GitHub",
                    title: "paullarkiin",
                    href: siteConfig.github,
                  },
                  {
                    label: "Cosmos",
                    title: "paullarkin",
                    href: "https://www.cosmos.so/paullarkin/collections",
                  },
                ],
              },
              {
                heading: "Colophon",
                items: [
                  {
                    label: "Built",
                    title: "Using Next.js, Tailwind CSS, and MDX",
                  },
                  { label: "Type", title: "Manrope" },
                ],
              },
            ]}
          />
        </div>
      </section>
    </PageShell>
  );
}
