"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { consultationCta, mainNav } from "@/content/site";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const isActive = (pathname: string | null, href: string) =>
  pathname !== null && (pathname === href || pathname.startsWith(`${href}/`));

type NavBarProps = { pathname: string | null; phone: string; phoneHref: string };

/** Desktop nav + mobile menu. `pathname` is null in the prerendered fallback. */
export function NavBar({ pathname, phone, phoneHref }: NavBarProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      {/* Desktop */}
      <nav aria-label="Main" className="hidden lg:block">
        <ul className="flex items-center gap-1">
          {mainNav.map((item) => (
            <li key={item.href} className="group relative">
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                data-active={isActive(pathname, item.href) || undefined}
                className={cn(
                  "nav-link inline-flex items-center gap-1 rounded-md px-3 py-2 text-[0.95rem] font-semibold hover:text-brand-dark motion-safe:transition-colors",
                  isActive(pathname, item.href) ? "text-brand-dark" : "text-ink",
                )}
              >
                {item.label}
                {item.children && <ChevronDown aria-hidden className="size-4" />}
              </Link>
              {item.children && (
                <div className="invisible absolute left-0 top-full z-20 pt-2 opacity-0 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 motion-safe:transition-opacity">
                  <ul className="w-72 rounded-lg border border-line bg-surface p-2 shadow-lg">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          aria-current={pathname === child.href ? "page" : undefined}
                          className={cn(
                            "block rounded-md px-3 py-2.5 text-sm font-medium hover:bg-surface-alt hover:text-brand-dark",
                            pathname === child.href ? "text-brand-dark" : "text-ink",
                          )}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        {/* Wrapper controls visibility: the button's own inline-flex would override `hidden`. */}
        <div className="hidden sm:block">
          <Link href={consultationCta.href} className={buttonClasses("primary", "sm")}>
            {consultationCta.label}
          </Link>
        </div>
        <button
          type="button"
          className="menu-toggle inline-flex size-11 items-center justify-center rounded-md text-ink hover:bg-surface-alt lg:hidden"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </div>

      {/* Mobile panel */}
      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-surface shadow-lg lg:hidden"
      >
        <nav aria-label="Mobile" className="px-4 pb-6 pt-2 sm:px-6">
          <ul className="divide-y divide-line">
            {mainNav.map((item) => (
              <li key={item.href} className="py-1">
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={cn(
                    "block py-3 text-lg font-semibold",
                    isActive(pathname, item.href) ? "text-brand-dark" : "text-ink",
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mb-2 space-y-1 border-l-2 border-line pl-4">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={close}
                          aria-current={pathname === child.href ? "page" : undefined}
                          className={cn(
                            "block py-2 text-base",
                            pathname === child.href ? "font-semibold text-brand-dark" : "text-text",
                          )}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <Link href={consultationCta.href} onClick={close} className={buttonClasses("primary", "md", "w-full")}>
              {consultationCta.label}
            </Link>
            <a href={phoneHref} className={buttonClasses("outline", "md", "w-full")}>
              <Phone aria-hidden className="size-4" />
              {phone}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}

/** Reads the current path for active-link styling. Render inside <Suspense>. */
export function ActiveNavBar(props: Omit<NavBarProps, "pathname">) {
  const pathname = usePathname();
  return <NavBar pathname={pathname} {...props} />;
}
