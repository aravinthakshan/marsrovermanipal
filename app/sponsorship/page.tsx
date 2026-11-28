"use client"

import Image from "next/image"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHeader from "@/components/page-header"
import { motion } from "framer-motion"
import { Mail, Users, Globe, Award } from "lucide-react"

const sponsors = [
  { name: "MAHE", logo: "/sponsors/Mahe.jpg" },
  { name: "NVIDIA", logo: "/sponsors/NVIDIA.jpg" },
  { name: "Altium Designer", logo: "/sponsors/altium_designer.png" },
  { name: "ANSYS", logo: "/sponsors/ansys.png" },
  { name: "PCB Power", logo: "/sponsors/PCB_Power.png" },
  { name: "Solidworks", logo: "/sponsors/Solidworks.png" },
  { name: "Sujanand", logo: "/sponsors/Sujanand.png" },
  { name: "Wheeleez", logo: "/sponsors/Wheeleez.png" },
]

const benefits = [
  {
    icon: Users,
    title: "Access to 20,000+ Students",
    description: "Direct exposure to innovative engineering students from Manipal Academy of Higher Education.",
  },
  {
    icon: Globe,
    title: "Global Visibility",
    description: "Feature in international competitions, social media, and technical festivals like TechTatva.",
  },
  {
    icon: Award,
    title: "Corporate Social Responsibility",
    description: "Invest in the future of education and autonomous robotics research.",
  },
  {
    icon: Mail,
    title: "Direct Engagement",
    description: "Visit our workshop, attend events, and connect with talented future engineers.",
  },
]

const brochurePages = [
  "/brochure/1.webp",
  "/brochure/2.webp",
  "/brochure/3.webp",
  "/brochure/4.webp",
  "/brochure/5.webp",
  "/brochure/6.webp",
  "/brochure/7.webp",
  "/brochure/8.webp",
  "/brochure/9.webp",
  "/brochure/10.webp",
]

export default function SponsorshipPage() {
  return (
    <main className="bg-base min-h-screen text-ink">
      <Header />

      <PageHeader
        eyebrow="Sponsorship"
        title={<>Partner with <span className="text-mars">us.</span></>}
        lead="Mars Rover Manipal is a leading student project team of Manipal Academy of Higher Education. Each year the team builds a more capable rover that outperforms the last."
      >
        <div className="flex flex-wrap gap-3">
          <a href="mailto:marsrovermanipal@gmail.com" className="btn btn-light">
            <Mail className="h-4 w-4" />
            Email the team
          </a>
          <a href="#brochure" className="btn btn-ghost">View brochure</a>
        </div>
      </PageHeader>

      {/* Team Image */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="pt-16 md:pt-24 mb-24 md:mb-32"
      >
        <div className="wrap">
          <div className="relative w-full aspect-video overflow-hidden rounded-[10px] border border-line">
            <Image
              src="/brochure/team.jpg"
              alt="Mars Rover Manipal Team"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </motion.div>

      {/* Why Sponsor Section */}
      <div className="pb-24 md:pb-32">
        <div className="wrap">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="h-section mb-4">Why sponsor us?</h2>
            <p className="lead max-w-2xl">
              Your investment allows us to further our research into autonomous robotics and space exploration.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card flex gap-5 p-7"
              >
                <div className="flex-shrink-0">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-mars-line bg-mars-soft"><benefit.icon className="w-[18px] h-[18px] text-mars" /></span>
                </div>
                <div>
                  <h3 className="text-[19px] font-medium text-ink mb-2">{benefit.title}</h3>
                  <p className="text-ink-60">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Info Sections */}
          <div className="space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col md:flex-row gap-8 items-center"
            >
              <div className="w-full md:w-1/2">
                <div className="relative aspect-video rounded-[10px] overflow-hidden border border-line">
                  <Image
                    src="/photos20/PCB Power.webp"
                    alt="PCB Power Sponsorship"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <p className="font-serif text-[22px] md:text-[26px] leading-[1.35] tracking-[-0.01em] text-ink-80 text-pretty">
                  Sponsoring a team like us goes a long way in ensuring the Corporate Social Responsibility 
                  for your company. When you invest in us, you invest in the future of education. An autonomous 
                  rover can open doors to a large number of possibilities, ranging from disaster management 
                  to environment cleanliness.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col md:flex-row-reverse gap-8 items-center"
            >
              <div className="w-full md:w-1/2">
                <div className="relative aspect-video rounded-[10px] overflow-hidden border border-line">
                  <Image
                    src="/Sponsorship/tushaar_wsu.webp"
                    alt="Team at Competition"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <p className="font-serif text-[22px] md:text-[26px] leading-[1.35] tracking-[-0.01em] text-ink-80 text-pretty">
                  Home to about 20,000 students from all parts of the world, very few colleges provide diversity, 
                  as Manipal Academy of Higher Education does. Joining our family of sponsors provides your company 
                  exposure to all of these students. Your company will come in direct contact with innovative and 
                  dedicated students, who are experienced and more than able to handle situations.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Current Sponsors */}
      <div className="mb-24 md:mb-32 border-y border-line bg-raised">
        <div className="wrap py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="h-section mb-4">Our sponsors</h2>
            <p className="lead">
              We are grateful to our sponsors who make our work possible.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {sponsors.map((sponsor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-[#f2ebe4] rounded-[10px] p-6 flex items-center justify-center aspect-[4/3] transition-transform duration-500 ease-out hover:-translate-y-1"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={sponsor.logo}
                    alt={sponsor.name}
                    fill
                    className="object-contain p-2"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Brochure Section */}
      <div id="brochure" className="pb-24 md:pb-32 scroll-mt-24">
        <div className="wrap">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="h-section mb-4">Our brochure</h2>
            <p className="lead">
              Learn more about our team and what we do.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {brochurePages.map((page, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative aspect-[3/4] rounded-[10px] overflow-hidden border border-line hover:border-line-2 transition-colors cursor-pointer"
              >
                <Image
                  src={page}
                  alt={`Brochure page ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="pb-24 md:pb-32">
        <div className="wrap max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-raised border border-mars-line rounded-[14px] p-8 md:p-14 text-center relative overflow-hidden"
          >
            <h2 className="h-section !text-[clamp(26px,3vw,38px)] mb-4">Interested in Sponsoring?</h2>
            <p className="text-ink-80 mb-8 max-w-xl mx-auto">
              Get in touch with us to learn more about sponsorship opportunities and how we can work together.
            </p>
            
            {/* Contact Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="rounded-[10px] border border-line bg-base p-5">
                <p className="font-medium text-ink">Aarish Patel</p>
                <a href="tel:+919769572334" className="text-mars hover:text-ink transition-colors">
                  +91 97695 72334
                </a>
              </div>
              <div className="rounded-[10px] border border-line bg-base p-5">
                <p className="font-medium text-ink">Kedar Pradeep Vetal</p>
                <a href="tel:+919699975047" className="text-mars hover:text-ink transition-colors">
                  +91 96999 75047
                </a>
              </div>
              <div className="rounded-[10px] border border-line bg-base p-5">
                <p className="font-medium text-ink">Krishna Biranje</p>
                <a href="tel:+916362384646" className="text-mars hover:text-ink transition-colors">
                  +91 63623 84646
                </a>
              </div>
            </div>

            <a
              href="mailto:marsrovermanipal@gmail.com"
              className="btn btn-light"
            >
              <Mail className="w-5 h-5" />
              Email Us
            </a>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
