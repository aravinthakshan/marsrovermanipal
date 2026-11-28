import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Mail } from "lucide-react"
import Reveal from "./reveal"

export default function Cta() {
  return (
    <section className="relative z-20 bg-base pb-24 md:pb-32">
      <div className="wrap">
        <Reveal y={24}>
          <div className="relative overflow-hidden rounded-[14px] border border-line bg-raised">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative z-10 p-8 sm:p-12 lg:p-16">
                <p className="eyebrow mb-6 flex items-center gap-3">
                  <span className="h-px w-6 bg-mars" />
                  Sponsorship
                </p>
                <h2 className="h-section">Help us build the next rover.</h2>
                <p className="lead mt-6 max-w-md">
                  Partners fund the parts, travel and research that take a student rover from the workshop
                  in Manipal to the world&apos;s top challenges.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href="/sponsorship" className="btn btn-light">
                    Partner with us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href="mailto:marsrovermanipal@gmail.com" className="btn btn-ghost">
                    <Mail className="h-4 w-4" />
                    Email the team
                  </a>
                </div>
              </div>
              <div className="relative min-h-[280px] lg:min-h-full">
                <Image
                  src="/site/team-flag.jpg"
                  alt="The team with the rover and the Indian flag at the competition site"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-[#141110] via-[#141110]/20 to-transparent"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
