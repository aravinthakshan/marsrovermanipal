"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

const contacts = [
  { name: "Aarish Patel", phone: "+91 97695 72334", tel: "+919769572334" },
  { name: "Kedar Pradeep Vetal", phone: "+91 96999 75047", tel: "+919699975047" },
  { name: "Krishna Biranje", phone: "+91 63623 84646", tel: "+916362384646" },
]

const socials = [
  { label: "LinkedIn", href: "https://in.linkedin.com/company/marsrovermanipal" },
  { label: "Instagram", href: "https://www.instagram.com/marsrovermanipal/?hl=en" },
  { label: "Facebook", href: "https://www.facebook.com/MarsRoverManipal/" },
  { label: "YouTube", href: "https://www.youtube.com/marsrovermanipal" },
]

const pages = [
  { label: "Home", href: "/" },
  { label: "Team", href: "/team" },
  { label: "Competitions", href: "/competitions" },
  { label: "IRC 2026", href: "/irc" },
  { label: "Research", href: "/research" },
  { label: "Sponsorship", href: "/sponsorship" },
]

export default function Footer() {
  // Reveal from beneath: the footer's contents start shifted up and settle as it scrolls in,
  // so the page appears to lift away and uncover it.
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-45%", "0%"])
  const shade = useTransform(scrollYProgress, [0, 1], [0.7, 0])

  return (
    <footer ref={ref} className="relative z-10 overflow-hidden border-t border-line bg-raised font-sans text-ink">
      <motion.div aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 z-10 bg-[#0b0908]" />
      <motion.div style={{ y }} className="will-change-transform">
      <div className="wrap pt-16 md:pt-24">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-2 md:col-span-4">
            <div className="flex items-center gap-3">
              <Image src="/site/logo-96.png" alt="" width={40} height={40} className="rounded-full" />
              <span className="text-[16px] font-medium">Mars Rover Manipal</span>
            </div>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ink-60">
              MAHE Automobile Workshop, MIT, Manipal, India 576104
            </p>
            <a
              href="https://maps.app.goo.gl/gqBbFr8yTVhM9Ccz7"
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow mt-4 !text-[13px]"
            >
              Open in Maps <span aria-hidden>→</span>
            </a>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-5">Pages</p>
            <ul className="space-y-3 text-[14px]">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="text-ink-80 transition-colors hover:text-ink">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-5">Follow</p>
            <ul className="space-y-3 text-[14px]">
              {socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-ink-80 transition-colors hover:text-ink"
                  >
                    {s.label}
                    <ArrowUpRight className="h-3 w-3 text-ink-45 transition-colors group-hover:text-mars" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-4">
            <p className="eyebrow mb-5">Contact</p>
            <a
              href="mailto:marsrovermanipal@gmail.com"
              className="font-serif text-[22px] sm:text-[26px] tracking-[-0.015em] transition-colors hover:text-mars break-all sm:break-normal"
            >
              marsrovermanipal@gmail.com
            </a>
            <ul className="mt-6 space-y-2.5 text-[14px]">
              {contacts.map((c) => (
                <li key={c.tel} className="flex justify-between gap-4 border-b border-line pb-2.5">
                  <span className="text-ink-60">{c.name}</span>
                  <a href={`tel:${c.tel}`} className="tabular-nums text-ink-80 transition-colors hover:text-ink">
                    {c.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div aria-hidden className="mt-20 md:mt-28 select-none">
          <p className="display whitespace-nowrap text-[15.5vw] leading-[0.8] [color:rgb(242_235_228/0.07)] -mb-[2.2vw]">
            Design to discover
          </p>
        </div>
      </div>
      </motion.div>

      <div className="relative z-20 border-t border-line bg-raised">
        <div className="wrap flex flex-col sm:flex-row justify-between gap-2 py-6 text-[13px] text-ink-45">
          <p>© {new Date().getFullYear()} Mars Rover Manipal</p>
          <p>
            Website built by{" "}
            <a
              href="https://www.linkedin.com/in/aravinthakshan/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-80 underline decoration-line-2 underline-offset-4 transition-colors hover:text-ink"
            >
              Aravinthakshan
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
