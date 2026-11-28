"use client"

import Image from "next/image"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHeader from "@/components/page-header"
import { motion } from "framer-motion"
import { Trophy, Medal, Award, Star } from "lucide-react"

const achievements = [
  {
    year: "2025",
    competition: "International Rover Challenge 2025",
    position: "1st Worldwide",
    highlight: true,
  },
  {
    year: "2025",
    competition: "European Rover Challenge 2025",
    position: "10th Worldwide",
    highlight: false,
  },
  {
    year: "2024",
    competition: "International Rover Challenge 2024",
    position: "1st Worldwide",
    highlight: true,
  },
  {
    year: "2024",
    competition: "University Rover Challenge 2024",
    position: "3rd in Science Mission",
    highlight: false,
  },
  {
    year: "2023",
    competition: "International Rover Challenge 2023",
    position: "3rd Worldwide",
    highlight: false,
  },
  {
    year: "2022",
    competition: "European Rover Challenge 2022",
    position: "2nd Worldwide",
    highlight: true,
  },
  {
    year: "2021",
    competition: "International Rover Design Challenge 2021",
    position: "3rd Worldwide",
    highlight: false,
  },
  {
    year: "2021",
    competition: "European Rover Challenge 2021",
    position: "4th Worldwide",
    highlight: false,
  },
  {
    year: "2020",
    competition: "University Rover Challenge 2020",
    position: "7th Worldwide",
    highlight: false,
  },
  {
    year: "2019",
    competition: "University Rover Challenge 2019",
    position: "1st in Asia | 8th Worldwide",
    highlight: true,
  },
  {
    year: "2018",
    competition: "International Rover Challenge 2018",
    position: "1st Worldwide",
    highlight: true,
  },
  {
    year: "2018",
    competition: "University Rover Challenge 2018",
    position: "7th Worldwide",
    highlight: false,
  },
  {
    year: "2017",
    competition: "University Rover Challenge 2017",
    position: "1st in Asia | 8th Worldwide",
    highlight: true,
  },
]

function getPositionIcon(position: string, highlight: boolean) {
  const lower = position.toLowerCase()
  if (lower.includes("1st") && !lower.includes("asia")) {
    return <Trophy className="w-5 h-5 text-mars" />
  } else if (lower.includes("1st in asia") || lower.includes("2nd")) {
    return <Medal className="w-5 h-5 text-ink-80" />
  } else if (lower.includes("3rd")) {
    return <Medal className="w-5 h-5 text-[#c8875e]" />
  } else if (highlight) {
    return <Star className="w-5 h-5 text-mars" />
  }
  return <Award className="w-5 h-5 text-ink-60" />
}

function AchievementCard({ achievement, index }: { achievement: typeof achievements[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`group relative flex items-center gap-4 sm:gap-6 p-5 sm:p-6 rounded-[10px] overflow-hidden border transition-all duration-300 ${
        achievement.highlight
          ? "border-mars-line bg-mars-soft"
          : "border-line hover:border-line-2 bg-raised"
      }`}
    >
      {/* Year */}
      <div className="flex-shrink-0 w-16 text-center">
        <span className="font-mono text-[14px] tracking-[0.06em] text-ink-45">{achievement.year}</span>
      </div>

      {/* Icon */}
      <div className="flex-shrink-0">
        {getPositionIcon(achievement.position, achievement.highlight)}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className="font-serif text-[19px] sm:text-[22px] leading-tight tracking-[-0.01em] text-ink">{achievement.competition}</h3>
        <p className={`text-sm font-medium ${achievement.highlight ? "text-mars" : "text-ink-60"}`}>
          {achievement.position}
        </p>
      </div>

      {/* Highlight indicator */}
      {achievement.highlight && (
        <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-t-[rgb(226_116_67/0.35)] border-l-[40px] border-l-transparent" />
      )}
    </motion.div>
  )
}

export default function IRCPage() {
  return (
    <main className="bg-base min-h-screen text-ink">
      <Header />

      <PageHeader
        eyebrow="IRC 2026"
        title={<>International <span className="text-mars">Rover Challenge.</span></>}
        lead="A global space robotics competition by the Space Robotics Society (SPROS). University teams conceptualise, design, build and operate next-generation rovers in simulated Martian conditions."
      >
        <div className="inline-flex items-center gap-3 rounded-full border border-line py-1.5 pl-1.5 pr-4">
          <span className="relative h-8 w-8 overflow-hidden rounded-full bg-[#f2ebe4]">
            <Image src="/comp_logo/SPROS_IRC_logo.png" alt="" fill className="object-contain p-1" />
          </span>
          <span className="text-[13px] text-ink-80">Space Robotics Society (SPROS)</span>
        </div>
      </PageHeader>

      <div className="pt-16 md:pt-24 pb-16">
        <div className="wrap">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <p className="eyebrow lg:col-span-3 flex items-center gap-3 self-start">
              <span className="h-px w-6 bg-mars" />
              Why we compete
            </p>
            <p className="lg:col-span-9 font-serif text-[24px] md:text-[32px] leading-[1.3] tracking-[-0.012em] text-ink-80 text-pretty">
              IRC gives students a real, interdisciplinary engineering experience: mechanical, electrical,
              software and life sciences, alongside project management, systems engineering and business
              planning. It is where our rover designs, mission strategies and science systems meet the field.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 border-y border-line mb-4"
          >
            <div className="py-8 px-5 md:px-6 border-line [&:not(:first-child)]:border-l max-md:[&:nth-child(3)]:border-l-0 max-md:[&:nth-child(n+3)]:border-t">
              <div className="font-serif text-[44px] md:text-[56px] leading-none tracking-[-0.02em] text-mars mb-3">4</div>
              <div className="eyebrow">1st Place Wins</div>
            </div>
            <div className="py-8 px-5 md:px-6 border-line [&:not(:first-child)]:border-l max-md:[&:nth-child(3)]:border-l-0 max-md:[&:nth-child(n+3)]:border-t">
              <div className="font-serif text-[44px] md:text-[56px] leading-none tracking-[-0.02em] text-ink mb-3">13+</div>
              <div className="eyebrow">Competitions</div>
            </div>
            <div className="py-8 px-5 md:px-6 border-line [&:not(:first-child)]:border-l max-md:[&:nth-child(3)]:border-l-0 max-md:[&:nth-child(n+3)]:border-t">
              <div className="font-serif text-[44px] md:text-[56px] leading-none tracking-[-0.02em] text-ink mb-3">9+</div>
              <div className="eyebrow">Years of Excellence</div>
            </div>
            <div className="py-8 px-5 md:px-6 border-line [&:not(:first-child)]:border-l max-md:[&:nth-child(3)]:border-l-0 max-md:[&:nth-child(n+3)]:border-t">
              <div className="font-serif text-[44px] md:text-[56px] leading-none tracking-[-0.02em] text-ink mb-3">Top 10</div>
              <div className="eyebrow">Consistently</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Featured Image Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-24 md:mb-32"
      >
        <div className="wrap">
          <div className="relative w-full overflow-hidden rounded-[10px] border border-line">
            <Image
              src="/irc-mit.png"
              alt="Mars Rover Manipal Team at IRC"
              width={1920}
              height={1080}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
          <p className="eyebrow mt-4">
            Mars Rover Manipal — IRC Champions
          </p>
        </div>
      </motion.div>

      {/* Achievements Section */}
      <div className="pb-24 md:pb-32">
        <div className="wrap max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="h-section mb-4">Our achievements</h2>
            <p className="text-ink-60">
              A legacy of excellence in international rover competitions
            </p>
          </motion.div>

          <div className="space-y-3">
            {achievements.map((achievement, index) => (
              <AchievementCard key={index} achievement={achievement} index={index} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
