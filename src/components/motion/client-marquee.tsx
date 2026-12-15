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
        <li key={c.id} className="flex h-28 w-48 shrink-0 items-center justify-center rounded-2xl bg-white p-5 ring-1 ring-inset ring-line">
          <Image
            src={c.logoUrl}
            alt={hidden ? "" : c.name}
            width={240}
            height={120}
            sizes="192px"
            className="max-h-full w-auto object-contain"
          />
        </li>
      ))}
    </ul>
  );

  return (
    // One block for the scroll zoom (the strip grows in as a whole), and a steady pace however many
    // logos there are: about 3 seconds per logo.
    <div data-zoom-block className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:[mask-image:none]">
      <div className="marquee-track flex w-max motion-reduce:w-auto" style={{ animationDuration: `${clients.length * 3}s` }}>
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}
