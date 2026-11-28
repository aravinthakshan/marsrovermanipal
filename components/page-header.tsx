"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

const EASE = [0.23, 1, 0.32, 1] as const

/** Shared top-of-page block for inner pages: mono eyebrow, serif title, lead text. */
export default function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
}) {
  const reduce = useReducedMotion()
  const item = (i: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay: 0.08 + i * 0.08 },
  })

  return (
    <header className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 h-[420px] opacity-70"
        style={{
          background:
            "radial-gradient(60% 60% at 20% 0%, rgb(226 116 67 / 0.14), transparent 70%)",
        }}
      />
      <div className="wrap relative pt-36 md:pt-44 pb-14 md:pb-20">
        <motion.p {...item(0)} className="eyebrow mb-6 flex items-center gap-3">
          <span className="h-px w-6 bg-mars" />
          {eyebrow}
        </motion.p>
        <motion.h1
          {...item(1)}
          className="display text-[44px] sm:text-6xl md:text-7xl lg:text-[88px] max-w-5xl text-balance"
        >
          {title}
        </motion.h1>
        {lead && (
          <motion.p {...item(2)} className="lead mt-7 max-w-2xl">
            {lead}
          </motion.p>
        )}
        {children && <motion.div {...item(3)} className="mt-10">{children}</motion.div>}
      </div>
    </header>
  )
}
