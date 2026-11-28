import Image from "next/image"
import Link from "next/link"
import Reveal from "./reveal"

const disciplines = [
  {
    n: "01",
    title: "Mechanical",
    body: "Chassis, suspension and robotic arm, designed and manufactured in our own workshop.",
  },
  {
    n: "02",
    title: "Electronics & control",
    body: "Power systems, custom PCBs, motor control and the communication link to base station.",
  },
  {
    n: "03",
    title: "AI & autonomy",
    body: "Perception, localisation and navigation so the rover can traverse terrain on its own.",
  },
  {
    n: "04",
    title: "Life science",
    body: "Sample collection and on-board analysis for the science missions of each challenge.",
  },
]

export default function Featured() {
  return (
    <section id="about" className="relative z-20 -mt-px rounded-t-[20px] md:rounded-t-[28px] bg-base py-24 md:py-36 scroll-mt-16 shadow-[0_-40px_80px_rgba(0,0,0,0.55)]">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow mb-6 flex items-center gap-3">
                <span className="h-px w-6 bg-mars" />
                About us
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h-section">A student team building rovers for Mars.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead mt-8">
                Mars Rover Manipal is a multi-disciplinary student team from Manipal Academy of Higher
                Education (MAHE). We design and build next-generation rovers for exploring extraterrestrial
                environments, and study how robotics can serve interplanetary missions.
              </p>
              <p className="lead mt-5">
                Every year we compete at the University Rover Challenge, organised by the Mars Society in
                Utah. At URC 2019 we finished 8th of 84 teams worldwide and 1st among Asian teams. The team
                pushes students past the classroom into hands-on engineering, and runs research on the role
                of rovers in future Mars missions.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
              <Link href="/team" className="link-arrow">
                Meet the team <span aria-hidden>→</span>
              </Link>
              <Link href="/research" className="link-arrow">
                Our research <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal y={28}>
              <figure>
                <div className="relative aspect-[4/5] sm:aspect-[5/4] overflow-hidden rounded-[10px] border border-line">
                  <Image
                    src="/site/rover-desert.jpg"
                    alt="The Mars Rover Manipal rover on a desert test course"
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="eyebrow mt-4 flex justify-between gap-4">
                  <span>Field trials</span>
                  <span className="text-ink-45">Mars Desert Research Station, Utah</span>
                </figcaption>
              </figure>
            </Reveal>

            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 border-t border-line">
              {disciplines.map((d, i) => (
                <Reveal
                  key={d.n}
                  delay={0.06 * i}
                  className={`py-8 border-b border-line ${i % 2 === 0 ? "sm:pr-8" : "sm:pl-8 sm:border-l"}`}
                >
                  <p className="font-mono text-[11px] tracking-[0.14em] text-mars">{d.n}</p>
                  <h3 className="mt-4 text-[19px] font-medium tracking-[-0.01em]">{d.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-60">{d.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
