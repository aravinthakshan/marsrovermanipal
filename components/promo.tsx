"use client"

import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

/**
 * Window reveal: the photo is fixed to the viewport and this section's clip-path acts as a
 * window onto it, so the picture appears to stay still while the page scrolls past.
 */
export default function Promo() {
  const container = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0vh", "0vh"] : ["-8vh", "8vh"])

  return (
    <section
      ref={container}
      className="relative z-20 h-[88svh] min-h-[560px] bg-base"
      style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
    >
      <div className="fixed left-0 top-[-10vh] h-[120vh] w-full">
        <motion.div style={{ y }} className="relative h-full w-full will-change-transform">
          <Image
            src="/site/mars-terrain.jpg"
            alt="Rendered Martian terrain with tall rust-red ridges"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-[#0b0908]/5" />
        </motion.div>
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b0908]/85 via-transparent via-45% to-[#0b0908]/40" />

      <div className="wrap relative z-10 flex h-full flex-col justify-between py-14 md:py-20">
        <p className="eyebrow flex items-center gap-3 text-ink-80">
          <span className="h-px w-6 bg-mars" />
          In the press
        </p>
        <blockquote className="max-w-4xl">
          <p className="display text-[34px] sm:text-5xl md:text-6xl lg:text-[72px] leading-[1.04] text-balance">
            Featured in leading newspapers, technical blogs and international magazines.
          </p>
        </blockquote>
      </div>
    </section>
  )
}
