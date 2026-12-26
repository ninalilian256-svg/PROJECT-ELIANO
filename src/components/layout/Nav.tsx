"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { ModeToggle } from "@/components/layout/ModeToggle";
import { mainNav, site } from "@/content/site";

export function Nav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 320 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[80] -translate-y-24 rounded-lg bg-cyan px-4 py-2 text-sm font-semibold text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-3 z-[60] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] md:top-5 ${hidden && !open ? "-translate-y-[140%]" : "translate-y-0"}`}
      >
        <div className="container-x">
          <nav
            aria-label="Main"
            className={`glass relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl py-1.5 pr-1.5 pl-3.5 transition-shadow duration-500 sm:py-2 sm:pr-2 sm:pl-4 ${scrolled ? "shadow-[0_24px_60px_-28px_rgba(0,0,0,0.8)]" : ""}`}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent"
            />
            <Link href="/" aria-label={`${site.name} home`} className="min-w-0 shrink-0">
              <Logo
                size={32}
                iconClass="h-[24px] w-auto min-[400px]:h-[28px]"
                wordClass="h-auto w-[58px] min-[400px]:w-[66px]"
              />
            </Link>

            {/* Desktop links — Contact is covered by the Let's Talk button */}
            <ul className="hidden items-center gap-0.5 lg:flex">
              {mainNav
                .filter((item) => item.href !== "/contact")
                .map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href} className="relative">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`relative z-10 block rounded-lg px-2.5 py-2 font-mono text-[0.68rem] font-medium tracking-[0.08em] whitespace-nowrap uppercase transition-colors xl:px-3 xl:text-[0.72rem] ${active ? "text-[color:var(--fg)]" : "text-muted hover:text-[color:var(--fg)]"}`}
                      >
                        {item.label}
                      </Link>
                      {active && (
                        <motion.span
                          layoutId="nav-active"
                          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                          className="surface-strong absolute inset-0 rounded-lg"
                        >
                          <span className="absolute -bottom-[1px] left-1/2 h-[3px] w-4 -translate-x-1/2 rounded-full bg-orange" />
                        </motion.span>
                      )}
                    </li>
                  );
                })}
            </ul>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <ModeToggle />
              <Button href="/contact" size="sm" className="hidden md:inline-block">
                Let&apos;s Talk
              </Button>
              <button
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="surface grid h-10 w-10 place-items-center rounded-xl lg:hidden"
              >
                {open ? <X size={17} /> : <Menu size={17} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[55] overflow-y-auto bg-ink text-ice lg:hidden"
          >
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="tech-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
              <div className="absolute -top-32 -right-24 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(23,71,255,0.55),transparent_65%)] blur-2xl" />
              <div className="absolute -bottom-32 -left-24 h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.35),transparent_65%)] blur-2xl" />
            </div>
            <div className="container-x relative flex min-h-full flex-col pt-28 pb-10">
              <p className="eyebrow mb-6 flex items-center gap-3 text-cyan">
                <span className="h-px w-8 bg-orange" /> Menu // Index
              </p>
              <ul className="space-y-1">
                {mainNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.15 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      className={`display flex items-baseline gap-4 py-1.5 text-[clamp(2.3rem,9.5vw,3.8rem)] uppercase ${isActive(item.href) ? "text-cyan" : "text-ice hover:text-cyan"}`}
                    >
                      <span className="font-mono text-xs font-medium tracking-widest text-orange">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-6 border-t border-ice/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <a href={`mailto:${site.contact.email}`} className="u-link font-mono text-sm text-ice/70">
                  {site.contact.email}
                </a>
                <Button href="/contact">Let&apos;s Talk</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
