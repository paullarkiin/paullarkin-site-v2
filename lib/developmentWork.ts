export type DevelopmentWorkItem = {
  title: string;
  tags: string[];
  href: string;
  src: string;
  width: number;
  height: number;
};

export const developmentWork: DevelopmentWorkItem[] = [
  {
    title: "Book Summaries",
    tags: ["NextJS"],
    href: "/work/book-summaries",
    src: "/images/work/book-summaries-card.png",
    width: 1374,
    height: 1328,
  },
  {
    title: "Lakrits UI",
    tags: ["UI Library"],
    href: "/work/lakrits-ui",
    src: "/images/projects/lakrits-ui/hero.png",
    width: 2400,
    height: 1600,
  },
];
