import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { getSiteSettings, telHref } from "@/lib/site-settings";
import { ActiveNavBar, NavBar } from "./nav-bar";
import { ScrollState } from "./scroll-state";

/**
 * Site header. On pages whose hero is marked `data-header-overlay`, it sits transparently over the
 * hero photo with white text and turns solid once the page scrolls or the phone menu opens.
 * The styling lives in globals.css ("Transparent header"), so it is correct on first paint.
 */
export async function Header() {
  const { settings } = await getSiteSettings();
  const phoneProps = { phone: settings.primaryPhone, phoneHref: telHref(settings.primaryPhone) };

  return (
    <header className="site-header sticky top-0 z-40">
      <ScrollState />
      <div className="site-header-bar relative border-b border-line bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85">
        <Container className="flex h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" className="shrink-0" aria-label={`${settings.companyName} home`}>
            <Image
              src="/brand/logo-color.png"
              alt={settings.companyName}
              width={167}
              height={50}
              loading="eager"
              className="logo-on-light h-9 w-auto sm:h-10"
            />
            <Image
              src="/brand/logo-white.png"
              alt=""
              width={133}
              height={56}
              loading="eager"
              className="logo-on-dark hidden h-10 w-auto sm:h-11"
            />
          </Link>
          <Suspense fallback={<NavBar pathname={null} {...phoneProps} />}>
            <ActiveNavBar {...phoneProps} />
          </Suspense>
        </Container>
      </div>
    </header>
  );
}
