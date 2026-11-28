import { ArrowUpRight } from "lucide-react"
import Reveal from "./reveal"

const articles = [
  {
    title: "MIT-MAHE team comes 3rd in 2nd edition of International Rover Design Challenge",
    excerpt:
      "A 30-member team of second and third-year engineering students designed rover parts around the conditions that would differ on Mars, scoring 530 points for their System Concept Review.",
    date: "2021",
    link: "https://navjeevanexpress.com/mit-mahe-team-comes-3rd-in-2nd-edition-of-international-rover-design-challenge/",
    source: "Navjeevan Express",
  },
  {
    title: "MIT students bag third place in rover design challenge",
    excerpt:
      "32 teams from 4 countries took part in IRDC 2021, conducted by The Mars Society South Asia. The Manipal team placed 3rd.",
    date: "2021",
    link: "https://www.thehindu.com/news/cities/Mangalore/mit-students-bag-third-place-in-rover-design-challenge/article36453386.ece",
    source: "The Hindu",
  },
  {
    title: "Mars Rover Manipal secures first place in Indian Rover Challenge 2018",
    excerpt:
      "The team won the Indian Rover Challenge 2018, showing its engineering and design strength in rover development for Mars exploration.",
    date: "2018",
    link: "https://timesofindia.indiatimes.com/city/mangaluru/mars-rover-manipal-secures-first-place-in-indian-rover-challenge-2018/articleshow/62495964.cms",
    source: "The Times of India",
  },
]

export default function News() {
  return (
    <section className="relative z-20 bg-base py-24 md:py-32">
      <div className="wrap">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <Reveal key={a.link} delay={0.07 * i}>
              <a
                href={a.link}
                target="_blank"
                rel="noopener noreferrer"
                className="card group flex h-full flex-col p-7 md:p-8 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="eyebrow">
                    {a.source} · {a.date}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-45 transition-all duration-500 ease-out group-hover:text-mars group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <h3 className="mt-8 font-serif text-[24px] leading-[1.18] tracking-[-0.015em] text-balance">
                  {a.title}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-60">{a.excerpt}</p>
                <span className="mt-auto pt-8 text-[13px] text-ink-80">Read article</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
