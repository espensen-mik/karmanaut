import { karmaPillars, getKarmaPillarHref } from "@/lib/constants/karma-pillars";

export type NavChildItem = {
  label: string;
  href: string;
  icon?: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: readonly NavChildItem[];
};

export const karmaNavItems: readonly NavChildItem[] = karmaPillars.map(
  (pillar) => ({
    label: pillar.title,
    href: getKarmaPillarHref(pillar.slug),
    icon: pillar.icon,
    description: pillar.navDescription,
  }),
);

// The logo links to the front page, so "Forside" is not repeated here.
export const navItems: readonly NavItem[] = [
  { label: "Karma er…", href: "/karma", children: karmaNavItems },
  { label: "Foredrag", href: "/foredrag" },
  { label: "Cases", href: "/cases" },
  { label: "Om os", href: "/om-os" },
  { label: "Kontakt", href: "/kontakt" },
];

export const ctaHref = "/kontakt";
export const ctaLabel = "Tryk for karma";

/** True when `pathname` is `href` or one of its sub-pages. */
export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
