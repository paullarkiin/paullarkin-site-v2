import Image from "next/image";
import Link from "next/link";
import type { DevelopmentWorkItem } from "@/lib/developmentWork";

export function DevelopmentWorkRow({
  items,
}: {
  items: DevelopmentWorkItem[];
}) {
  return (
    <ul className="grid grid-cols-2 gap-3">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="group block rounded-[14px] text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text sm:rounded-2xl"
          >
            <div className="relative flex aspect-3/4 items-center justify-center rounded-[14px] bg-surface-higher outline-1 outline-border-strong sm:aspect-4/5 sm:rounded-2xl">
              <Image
                src={item.src}
                width={item.width}
                height={item.height}
                alt=""
                preload
                sizes="(max-width: 767px) 40vw, 250px"
                className="h-auto w-[78%] rounded-lg transition-transform duration-200 ease-out motion-safe:group-hover:scale-[1.02] sm:rounded-xl"
              />
              <div
                aria-hidden="true"
                className="gallery-meta absolute inset-x-4 bottom-4 items-end justify-between gap-2 text-sm text-text"
              >
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-lg bg-surface px-3 py-2">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="shrink-0 rounded-lg bg-surface px-3 py-2">
                  View Project
                </span>
              </div>
            </div>
            <div className="mt-3 flex flex-col items-center gap-y-1 text-xs leading-4.5 text-text-muted">
              <span>{item.title}</span>
              <span
                aria-hidden="true"
                className="gallery-caption-link font-medium text-text underline decoration-border underline-offset-2"
              >
                View Project
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
