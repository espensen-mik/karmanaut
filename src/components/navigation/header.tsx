"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";

import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { useKarmaModal } from "@/components/karma/karma-modal-provider";
import {
  ctaLabel,
  isActivePath,
  navItems,
  type NavItem,
} from "@/lib/constants/navigation";
import { siteConfig } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";

const navLinkClasses =
  "relative inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-[15px] font-medium text-navy/80 transition-colors duration-200 hover:text-navy";

function ActiveDot() {
  return (
    <span
      aria-hidden="true"
      className="absolute bottom-1 left-1/2 size-[5px] -translate-x-1/2 rounded-full bg-coral"
    />
  );
}

type MegaPanelProps = {
  item: NavItem;
  onClose: () => void;
  onOpenKarma: () => void;
};

function MegaPanel({ item, onClose, onOpenKarma }: MegaPanelProps) {
  return (
    <motion.div
      id="karma-menu"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="absolute inset-x-0 top-full hidden lg:block"
    >
      <div className="rounded-b-3xl border-b border-navy/10 bg-cream-light shadow-[0_24px_48px_rgb(26_50_63/14%)]">
        <Container className="flex gap-8 py-8">
          <div className="grid flex-1 grid-cols-3 gap-2">
            {item.children?.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                onClick={onClose}
                className="flex items-start gap-4 rounded-2xl p-4 transition-colors duration-200 hover:bg-cream-dark/60"
              >
                {child.icon ? (
                  <Image
                    src={child.icon}
                    alt=""
                    width={52}
                    height={52}
                    className="size-[52px] shrink-0 object-contain"
                  />
                ) : null}
                <span className="flex flex-col gap-1">
                  <span className="font-display text-[26px] leading-none tracking-[0.02em] text-navy">
                    {child.label}
                  </span>
                  {child.description ? (
                    <span className="text-sm leading-[1.45] text-navy/70">
                      {child.description}
                    </span>
                  ) : null}
                </span>
              </Link>
            ))}
            <Link
              href={item.href}
              onClick={onClose}
              className="flex items-center p-4 text-sm font-semibold text-coral-dark hover:text-navy"
            >
              Se alt om karma →
            </Link>
          </div>

          <div className="relative flex w-[300px] shrink-0 flex-col gap-3 overflow-hidden rounded-[20px] bg-navy p-6 text-cream">
            <p className="font-display text-[30px] leading-[0.95]">
              Ved ikke helt, hvad I har brug for?
            </p>
            <p className="text-sm leading-normal text-cream/80">
              Fortæl os, hvor skoen trykker. Så kommer vi med et bud.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenKarma();
              }}
              className="mt-auto w-fit text-left text-[15px] font-semibold text-coral-light hover:text-cream"
            >
              {ctaLabel} →
            </button>
            <Image
              src={siteConfig.heart}
              alt=""
              width={84}
              height={84}
              className="pointer-events-none absolute -bottom-3.5 -right-3.5 w-[84px] opacity-90"
            />
          </div>
        </Container>
      </div>
    </motion.div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const { openModal } = useKarmaModal();

  const panelItem = navItems.find((item) => item.children);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    if (!panelOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setPanelOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [panelOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10">
      {/* The blur sits on its own layer: backdrop-filter on the header itself
          would trap the fixed-position menus inside it. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cream/90 backdrop-blur-lg"
      />
      <Container>
        <div className="flex h-20 items-center justify-between gap-6 lg:h-[88px]">
          <Link
            href="/"
            className="shrink-0"
            onClick={() => setPanelOpen(false)}
          >
            <Image
              src={siteConfig.logoHorizontal}
              alt={siteConfig.name}
              width={240}
              height={52}
              priority
              className="h-9 w-auto sm:h-10 lg:h-[42px]"
            />
          </Link>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primær navigation"
          >
            {navItems.map((item) => {
              const active = isActivePath(pathname, item.href);

              if (item.children) {
                return (
                  <button
                    key={item.href}
                    type="button"
                    aria-expanded={panelOpen}
                    aria-controls="karma-menu"
                    onClick={() => setPanelOpen((value) => !value)}
                    className={cn(
                      navLinkClasses,
                      panelOpen && "bg-cream-dark text-navy",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "size-4 transition-transform duration-200",
                        panelOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                    {active && !panelOpen ? <ActiveDot /> : null}
                  </button>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setPanelOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(navLinkClasses, active && "text-navy")}
                >
                  {item.label}
                  {active ? <ActiveDot /> : null}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="hidden text-sm text-navy/65 transition-colors hover:text-navy xl:inline"
            >
              {siteConfig.phone}
            </a>
            <button
              type="button"
              onClick={() => {
                setPanelOpen(false);
                openModal();
              }}
              className="group inline-flex h-[46px] items-center gap-2 rounded-full bg-coral px-[22px] text-[15px] font-semibold text-cream-light transition-colors duration-200 hover:bg-coral-dark"
            >
              {ctaLabel}
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-cream-dark px-4 text-[15px] font-semibold text-navy lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(true)}
          >
            Menu
            <Menu className="size-[18px]" aria-hidden="true" />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {panelOpen && panelItem ? (
          <>
            <motion.button
              type="button"
              aria-label="Luk menu"
              tabIndex={-1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setPanelOpen(false)}
              className="fixed inset-x-0 bottom-0 top-[88px] -z-10 hidden cursor-default bg-navy/20 lg:block"
            />
            <MegaPanel
              item={panelItem}
              onClose={() => setPanelOpen(false)}
              onOpenKarma={openModal}
            />
          </>
        ) : null}
      </AnimatePresence>

      <MobileNav
        open={mobileOpen}
        pathname={pathname}
        onClose={closeMobile}
      />
    </header>
  );
}
