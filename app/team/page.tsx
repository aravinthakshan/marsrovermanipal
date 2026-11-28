"use client"

import Image from "next/image"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHeader from "@/components/page-header"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Linkedin, Github, Globe } from "lucide-react"

interface TeamMember {
  name: string
  image: string
  year?: string
  position?: string
  domain?: string
  description?: string
  expertise?: string
  linkedin?: string
  github?: string
  website?: string
}

// Google Sheet ID and sheet names
const SPREADSHEET_ID = "1URxCnU98YvX7dtyJWE7PzLhrqQKdVDpI7y0C1bQt9H4"

// Sheet names for different sections
const SHEET_NAMES = {
  board: "Board",
  senior: "Senior team",
  rover: "Rover team",
  research: "Research",
}

// Convert Google Drive view link to direct image URL
function convertDriveUrl(url: string): string {
  if (!url) return ""
  
  const trimmedUrl = url.trim()
  
  // If it's a Google Drive link, convert it to direct view URL
  // Matches: /file/d/FILE_ID/ or /d/FILE_ID/ or id=FILE_ID
  const driveMatch = trimmedUrl.match(/(?:\/d\/|\/file\/d\/|id=)([a-zA-Z0-9_-]+)/)
  if (driveMatch) {
    // Use thumbnail URL which works better for public files
    return `https://drive.google.com/thumbnail?id=${driveMatch[1]}&sz=w1000`
  }
  
  // If it's just a filename (no http/https), assume it's in the team folder
  if (!trimmedUrl.startsWith("http") && !trimmedUrl.startsWith("/")) {
    return `/team/${trimmedUrl}`
  }
  
  return trimmedUrl
}

// Find column index by checking if header contains the keyword
function findColumnIndex(headers: string[], ...keywords: string[]): number {
  for (const keyword of keywords) {
    const index = headers.findIndex(h => h.includes(keyword))
    if (index !== -1) return index
  }
  return -1
}

// Get value from row by column index, with fallback
function getValue(row: string[], index: number): string {
  if (index === -1 || index >= row.length) return ""
  return row[index]?.trim() || ""
}

// Fetch data from Google Sheets
async function fetchSheetData(sheetName: string): Promise<TeamMember[]> {
  try {
    const url = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`
    const response = await fetch(url)
    const csvText = await response.text()
    
    // Parse CSV
    const rows = parseCSV(csvText)
    if (rows.length < 2) return []
    
    // Normalize headers: lowercase, trim, remove extra spaces
    const headers = rows[0].map(h => h.toLowerCase().trim().replace(/\s+/g, ' '))
    
    // Find column indices flexibly
    const nameIdx = findColumnIndex(headers, "name")
    const imageIdx = findColumnIndex(headers, "link to image", "image", "photo")
    const yearIdx = findColumnIndex(headers, "year")
    const positionIdx = findColumnIndex(headers, "position", "role")
    const domainIdx = findColumnIndex(headers, "domain")
    const descriptionIdx = findColumnIndex(headers, "description")
    const expertiseIdx = findColumnIndex(headers, "expertise")
    const linkedinIdx = findColumnIndex(headers, "linkedin")
    const githubIdx = findColumnIndex(headers, "github")
    const websiteIdx = findColumnIndex(headers, "website", "others")
    
    const data: TeamMember[] = []
    
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i]
      const name = getValue(row, nameIdx)
      if (!name) continue // Skip empty rows
      
      const imageUrl = getValue(row, imageIdx)
      
      const member: TeamMember = {
        name,
        image: convertDriveUrl(imageUrl),
        year: getValue(row, yearIdx),
        position: getValue(row, positionIdx),
        domain: getValue(row, domainIdx),
        description: getValue(row, descriptionIdx),
        expertise: getValue(row, expertiseIdx),
        linkedin: getValue(row, linkedinIdx),
        github: getValue(row, githubIdx),
        website: getValue(row, websiteIdx),
      }
      data.push(member)
    }
    
    return data
  } catch (error) {
    console.error(`Error fetching sheet ${sheetName}:`, error)
    return []
  }
}

// Parse CSV properly handling quoted fields
function parseCSV(text: string): string[][] {
  const rows: string[][] = []
  let currentRow: string[] = []
  let currentField = ""
  let inQuotes = false
  
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    const nextChar = text[i + 1]
    
    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        currentField += '"'
        i++
      } else if (char === '"') {
        inQuotes = false
      } else {
        currentField += char
      }
    } else {
      if (char === '"') {
        inQuotes = true
      } else if (char === ',') {
        currentRow.push(currentField)
        currentField = ""
      } else if (char === '\n' || (char === '\r' && nextChar === '\n')) {
        currentRow.push(currentField)
        rows.push(currentRow)
        currentRow = []
        currentField = ""
        if (char === '\r') i++
      } else if (char !== '\r') {
        currentField += char
      }
    }
  }
  
  if (currentField || currentRow.length > 0) {
    currentRow.push(currentField)
    rows.push(currentRow)
  }
  
  return rows
}

interface TeamSectionProps {
  title: string
  members: TeamMember[]
  showDetails?: boolean
}

function TeamSection({ title, members, showDetails = false }: TeamSectionProps) {
  if (members.length === 0) return null
  
  return (
    <section className="wrap pt-16 md:pt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="mb-10 flex items-baseline justify-between gap-6 border-b border-line pb-5">
          <h2 className="font-serif text-[32px] md:text-[44px] tracking-[-0.02em] leading-none">{title}</h2>
          <span className="eyebrow tabular-nums">{String(members.length).padStart(2, "0")} members</span>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {members.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: (index % 4) * 0.06 }}
              className="group relative w-full aspect-[3/4] overflow-hidden rounded-[10px] border border-line bg-raised"
            >
              <div className="absolute inset-0">
                {member.image ? (
                  member.image.startsWith("http") ? (
                    // Use regular img tag for external URLs (Google Drive, etc.)
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] grayscale-[35%] group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] grayscale-[35%] group-hover:grayscale-0"
                    />
                  )
                ) : (
                  <div className="w-full h-full bg-[#1c1817] flex items-center justify-center">
                    <span className="text-4xl text-ink-45">{member.name.charAt(0)}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0908] via-[#0b0908]/25 to-transparent opacity-90 transition-opacity duration-300" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <h3 className="font-serif text-[19px] sm:text-[23px] leading-tight tracking-[-0.015em] text-ink mb-1.5">{member.name}</h3>
                {member.position && (
                  <p className="font-mono text-[10px] sm:text-[11px] leading-snug tracking-[0.12em] text-ink-60 uppercase">{member.position}</p>
                )}
                {showDetails && member.expertise && (
                  <p className="text-xs text-ink-60 mt-2 line-clamp-2">{member.expertise}</p>
                )}
                
                {/* Social Links */}
                <div className="flex gap-3 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {member.linkedin && (
                    <a 
                      href={member.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-ink-60 hover:text-ink transition-colors"
                    >
                      <Linkedin size={18} />
                    </a>
                  )}
                  {member.github && (
                    <a 
                      href={member.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-ink-60 hover:text-ink transition-colors"
                    >
                      <Github size={18} />
                    </a>
                  )}
                  {member.website && (
                    <a 
                      href={member.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-ink-60 hover:text-ink transition-colors"
                    >
                      <Globe size={18} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default function TeamPage() {
  const [boardMembers, setBoardMembers] = useState<TeamMember[]>([])
  const [seniorMembers, setSeniorMembers] = useState<TeamMember[]>([])
  const [roverMembers, setRoverMembers] = useState<TeamMember[]>([])
  const [researchMembers, setResearchMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadTeamData() {
      setLoading(true)
      
      const [board, senior, rover, research] = await Promise.all([
        fetchSheetData(SHEET_NAMES.board),
        fetchSheetData(SHEET_NAMES.senior),
        fetchSheetData(SHEET_NAMES.rover),
        fetchSheetData(SHEET_NAMES.research),
      ])
      
      setBoardMembers(board)
      setSeniorMembers(senior)
      setRoverMembers(rover)
      setResearchMembers(research)
      setLoading(false)
    }
    
    loadTeamData()
  }, [])

  return (
    <main className="bg-base min-h-screen text-ink">
      <Header />
      
      <PageHeader
        eyebrow="The team"
        title={<>The people behind <span className="text-mars">the rover.</span></>}
        lead="Students from across MAHE's engineering and science programmes, working on mechanical design, electronics, autonomy, life science and research."
      />

      {loading ? (
        <div className="flex justify-center items-center py-32">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-line-2 border-t-mars" aria-label="Loading team"></div>
        </div>
      ) : (
        <>
          <TeamSection title="Board" members={boardMembers} showDetails />
          <TeamSection title="Senior Team" members={seniorMembers} />
          <TeamSection title="Rover Team" members={roverMembers} />
          <TeamSection title="Research" members={researchMembers} />
        </>
      )}

      <div className="h-24 md:h-32" />
      <Footer />
    </main>
  )
}
