"use client"

import { useEffect } from "react"
import Lenis from "@studio-freight/lenis"
import Hero from "@/components/hero"
import Featured from "@/components/featured"
import Record from "@/components/record"
import Promo from "@/components/promo"
import News from "@/components/news"
import Cta from "@/components/cta"
import Footer from "@/components/footer"

export default function Home() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const lenis = new Lenis({ lerp: 0.1 })
    let frame = 0
    function raf(time: number) {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  return (
    <main className="bg-base">
      <Hero />
      <Featured />
      <Record />
      <Promo />
      <News />
      <Cta />
      <Footer />
    </main>
  )
}
