import Image from "next/image";
import { getClients } from "@/lib/showcase";

/**
 * Client logos as a slowly scrolling strip (pauses on hover). The list is rendered twice for a
 * seamless loop; the copy is hidden from screen readers. With reduced motion it becomes a static,
 * wrapped row. Styles in globals.css (.marquee).
 */
export async function ClientMarquee() {
  const clients = await getClients();
  const list = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-4 pr-4 motion-reduce:flex-wrap motion-reduce:justify-center"
    >
      {clients.map((c) => (
        <li key={c.id} className="flex h-24 w-44 shrink-0 items-center justify-center rounded-lg border border-line bg-white p-4">
          <Image
            src={c.logoUrl}
            alt={hidden ? "" : c.name}
            width={240}
            height={120}
            sizes="176px"
            className="max-h-full w-auto object-contain"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:[mask-image:none]">
      <div className="marquee-track flex w-max motion-reduce:w-auto">
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}
