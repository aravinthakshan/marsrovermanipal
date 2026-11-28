"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Menu, X } from "lucide-react"

const navItems = [
  { label: "Team", href: "/team" },
  { label: "Competitions", href: "/competitions" },
  { label: "IRC 2026", href: "/irc" },
  { label: "Research", href: "/research" },
]

function normalize(path: string | null) {
  if (!path) return "/"
  return path.length > 1 ? path.replace(/\/+$/, "") : path
}

export default function Header() {
  const pathname = normalize(usePathname())
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const solid = scrolled || open

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-[1100] transition-[background-color,border-color,backdrop-filter] duration-500 ease-out border-b ${
        solid
          ? "bg-[rgb(11_9_8/0.72)] backdrop-blur-xl backdrop-saturate-150 border-line"
          : "bg-transparent border-transparent"
      }`}
    >
      <nav className="wrap flex h-16 md:h-[72px] items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3 shrink-0" onClick={() => setOpen(false)}>
          <Image
            src="/site/logo-96.png"
            alt=""
            width={32}
            height={32}
            className="rounded-full ring-1 ring-white/10"
            priority
          />
          <span className="text-[15px] font-medium tracking-[-0.01em] text-ink">
            Mars Rover Manipal
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-[14px] transition-colors duration-300 ${
                  active ? "text-ink" : "text-ink-60 hover:text-ink"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-1/2 -bottom-0.5 h-1 w-1 -translate-x-1/2 rounded-full bg-mars" />
                )}
              </Link>
            )
          })}
          <Link
            href="/sponsorship"
            aria-current={pathname === "/sponsorship" ? "page" : undefined}
            className="btn btn-light ml-3 !h-9 !px-4 !text-[13px]"
          >
            Sponsor us
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden -mr-2 grid h-10 w-10 place-items-center rounded-full text-ink"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
    </header>

      {/* Menu sheet lives outside <header>: the header's backdrop-filter would otherwise
          become the containing block for this fixed element and trap it in a 64px box. */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-x-0 top-16 bottom-0 z-[1090] bg-base"
          >
            <div className="wrap flex h-full flex-col justify-between pt-8 pb-10">
              <ul className="flex flex-col">
                {[{ label: "Home", href: "/" }, ...navItems, { label: "Sponsorship", href: "/sponsorship" }].map(
                  (item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.04 * i }}
                      className="border-b border-line"
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between py-4 font-serif text-[34px] tracking-[-0.02em] ${
                          pathname === item.href ? "text-mars" : "text-ink"
                        }`}
                      >
                        {item.label}
                        <ArrowUpRight className="h-5 w-5 text-ink-45" />
                      </Link>
                    </motion.li>
                  ),
                )}
              </ul>
              <a href="mailto:marsrovermanipal@gmail.com" className="eyebrow">
                marsrovermanipal@gmail.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
