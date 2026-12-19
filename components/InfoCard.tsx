import { Fragment } from "react";
import { ArrowUpRightIcon } from "@/components/icons/ArrowUpRightIcon";

type InfoLink = {
  title: string;
  href?: string;
};

export type InfoItem = {
  label: string;
} & ({ title: string; href?: string } | { links: InfoLink[] });

export type InfoGroup = {
  heading: string;
  items: InfoItem[];
};

function Row({ item }: { item: InfoItem }) {
  const links =
    "links" in item ? item.links : [{ title: item.title, href: item.href }];

  return (
    <div className="flex items-baseline gap-2.5 py-2.5 text-sm">
      <span className="w-14 shrink-0 font-mono text-xs text-text-muted">
        {item.label}
      </span>
      <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-medium">
        {links.map((link, i) => (
          <Fragment key={link.href ?? link.title}>
            {i > 0 ? (
              <span aria-hidden className="text-text-muted">
                /
              </span>
            ) : null}
            {link.href ? (
              <a
                href={link.href}
                {...(link.href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="group/link relative"
              >
                {link.title}
                <ArrowUpRightIcon className="absolute top-1/2 left-full ml-1 size-3.5 -translate-y-1/2 bg-surface-higher text-text-muted opacity-0 transition-opacity duration-200 group-hover/link:opacity-100 group-focus-visible/link:opacity-100 motion-reduce:transition-none" />
              </a>
            ) : (
              <span>{link.title}</span>
            )}
          </Fragment>
        ))}
      </span>
    </div>
  );
}

export function InfoCard({ groups }: { groups: InfoGroup[] }) {
  return (
    <div className="flex w-full flex-col gap-6 rounded-xl border border-border bg-surface-higher/50 px-6 py-5">
      {groups.map((group) => (
        <div key={group.heading}>
          <h3 className="mb-1.5 font-mono text-xs font-normal tracking-[0.08em] text-text-muted uppercase">
            {group.heading}
          </h3>
          <ul className="flex flex-col">
            {group.items.map((item) => (
              <li key={item.label}>
                <Row item={item} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
