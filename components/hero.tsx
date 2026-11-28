"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowDown, ArrowRight } from "lucide-react"
import Header from "./header"

const EASE = [0.23, 1, 0.32, 1] as const

const stats = [
  { value: "1st", label: "International Rover Challenge 2024 & 2025" },
  { value: "8th", label: "Worldwide at URC 2019, 1st in Asia" },
  { value: "7 yrs", label: "Best Indian team at URC, in a row" },
  { value: "35+", label: "Research publications" },
]

export default function Hero() {
  const container = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"],
  })
  // Pin the hero in place while the next section slides up over it (curtain effect).
  const pin = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.14])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.75])

  const rise = (i: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, ease: EASE, delay: 0.25 + i * 0.1 },
  })

  return (
    <section ref={container} className="relative z-0 min-h-[100svh] md:h-[100svh] md:min-h-[640px] flex flex-col [overflow-x:clip] bg-base">
      <Header />

      <motion.div style={{ y: pin }} className="absolute inset-0 will-change-transform">
        <motion.div style={{ scale }} className="absolute inset-0">
          <Image
            src="/site/hero-mars.jpg"
            fill
            priority
            alt=""
            sizes="100vw"
            className="object-cover object-[70%_50%] -scale-x-100"
          />
        </motion.div>

        {/* legibility washes */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#0b0908] via-[#0b0908]/70 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0b0908] via-[#0b0908]/60 to-transparent" />
        <motion.div aria-hidden style={{ opacity: dim }} className="absolute inset-0 bg-[#0b0908]" />
      </motion.div>

      <motion.div style={{ opacity: fade, y: pin }} className="relative z-10 flex flex-1 flex-col">
        <div className="wrap flex flex-1 flex-col justify-end pt-28 pb-8 md:pt-0 md:pb-14">
          <motion.p {...rise(0)} className="eyebrow mb-6 flex items-center gap-3">
            <span className="h-px w-6 bg-mars" />
            Manipal Academy of Higher Education
          </motion.p>

          <motion.h1
            {...rise(1)}
            className="display text-[52px] leading-[0.98] sm:text-[84px] md:text-[112px] lg:text-[136px]"
          >
            Design to
            <br />
            <span className="text-mars">discover.</span>
          </motion.h1>

          <motion.p {...rise(2)} className="lead mt-6 md:mt-7 max-w-xl text-ink-80">
            Mars Rover Manipal is a multi-disciplinary student team building next-generation rovers for
            the exploration of extraterrestrial environments.
          </motion.p>

          <motion.div {...rise(3)} className="mt-8 md:mt-9 flex flex-wrap items-center gap-2.5 md:gap-3">
            <a href="#about" className="btn btn-light">
              Our story
              <ArrowDown className="h-4 w-4" />
            </a>
            <Link href="/competitions" className="btn btn-ghost">
              Competition record
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.85 }}
            className="mt-10 md:mt-20 grid grid-cols-2 md:grid-cols-4 border-t border-line-2"
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`pt-5 pb-1 pr-4 ${i % 2 === 1 ? "pl-4 md:pl-6 border-l border-line" : ""} ${
                  i >= 2 ? "md:pl-6 md:border-l md:border-line mt-4 md:mt-0" : ""
                }`}
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-[30px] md:text-[44px] leading-none tracking-[-0.03em]">
                  {s.value}
                </dd>
                <dd className="mt-2 text-[12px] md:text-[13px] leading-snug text-ink-60 max-w-[220px]">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </motion.div>
    </section>
  )
}
