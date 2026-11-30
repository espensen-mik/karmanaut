"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";

import { useKarmaModal } from "@/components/karma/karma-modal-provider";
import { ctaLabel, isActivePath, navItems } from "@/lib/constants/navigation";
import { siteConfig } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";

type MobileNavProps = {
  open: boolean;
  pathname: string;
  onClose: () => void;
};

const bigLinkClasses =
  "block border-t border-navy/12 py-2.5 font-display text-[40px] leading-none text-navy";

export function MobileNav({ open, pathname, onClose }: MobileNavProps) {
  const { openModal } = useKarmaModal();
  const [karmaOpen, setKarmaOpen] = useState(true);

  // Keep the page behind from scrolling while the menu covers it.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-cream lg:hidden"
        >
          <div className="flex h-20 shrink-0 items-center justify-between px-6">
            <Link href="/" onClick={onClose}>
              <Image
                src={siteConfig.logoHorizontal}
                alt={siteConfig.name}
                width={240}
                height={52}
                className="h-9 w-auto sm:h-10"
              />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-4 text-[15px] font-semibold text-cream-light"
            >
              Luk
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex-1 px-6 pt-2" aria-label="Mobil navigation">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.href}>
                  <button
                    type="button"
                    aria-expanded={karmaOpen}
                    onClick={() => setKarmaOpen((value) => !value)}
                    className={cn(
                      bigLinkClasses,
                      "flex w-full items-center justify-between border-t-0 text-left",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "size-5 transition-transform duration-200",
                        karmaOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {karmaOpen ? (
                    <div className="flex flex-col pb-3 pt-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          aria-current={pathname === child.href ? "page" : undefined}
                          className="flex min-h-11 items-center gap-3 py-1.5 text-base font-medium text-navy"
                        >
                          {child.icon ? (
                            <Image
                              src={child.icon}
                              alt=""
                              width={32}
                              height={32}
                              className="size-8 object-contain"
                            />
                          ) : null}
                          {child.label}
                        </Link>
                      ))}
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="flex min-h-11 items-center text-sm font-semibold text-coral-dark"
                      >
                        Se alt om karma →
                      </Link>
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                  className={cn(
                    bigLinkClasses,
                    isActivePath(pathname, item.href) && "text-coral",
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
            <div className="border-t border-navy/12" />
          </nav>

          <div className="flex shrink-0 flex-col gap-3 px-6 pb-6 pt-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                openModal();
              }}
              className="flex h-[52px] w-full items-center justify-center rounded-full bg-coral text-base font-semibold text-cream-light"
            >
              {ctaLabel}
            </button>
            <div className="flex justify-between text-[13px] text-navy/65">
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
