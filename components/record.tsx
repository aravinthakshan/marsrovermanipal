import Link from "next/link"
import Reveal from "./reveal"

const results = [
  { year: "2025", event: "International Rover Challenge", result: "1st worldwide", win: true },
  { year: "2024", event: "International Rover Challenge", result: "1st worldwide", win: true },
  { year: "2024", event: "University Rover Challenge", result: "3rd in science mission", win: false },
  { year: "2022", event: "European Rover Challenge", result: "2nd worldwide", win: false },
  { year: "2020", event: "International Rover Design Challenge", result: "1st worldwide", win: true },
  { year: "2019", event: "University Rover Challenge", result: "8th worldwide · 1st in Asia", win: false },
  { year: "2018", event: "International Rover Challenge", result: "1st worldwide", win: true },
]

export default function Record() {
  return (
    <section className="relative z-20 bg-base pb-24 md:pb-36">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 border-t border-line pt-16 md:pt-24">
          <div>
            <Reveal>
              <p className="eyebrow mb-6 flex items-center gap-3">
                <span className="h-px w-6 bg-mars" />
                Track record
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h-section max-w-3xl">A decade at the world&apos;s top rover challenges.</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link href="/competitions" className="link-arrow shrink-0">
              All competitions <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>

        <ol className="mt-14 border-t border-line">
          {results.map((r, i) => (
            <Reveal
              as="li"
              key={`${r.year}-${r.event}`}
              delay={0.04 * i}
              className="group grid grid-cols-[64px_1fr] md:grid-cols-[120px_1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-line py-6 md:py-7 transition-colors duration-500 hover:bg-[rgb(242_235_228/0.02)]"
            >
              <span className="font-mono text-[13px] tracking-[0.06em] text-ink-45">{r.year}</span>
              <span className="font-serif text-[22px] md:text-[28px] leading-tight tracking-[-0.015em]">
                {r.event}
              </span>
              <span
                className={`col-start-2 md:col-start-3 text-[14px] md:text-right ${
                  r.win ? "text-mars" : "text-ink-60"
                }`}
              >
                {r.win && <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-mars" />}
                {r.result}
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
