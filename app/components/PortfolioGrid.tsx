"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { AcademicCapIcon, PlayIcon } from "@heroicons/react/24/outline"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

const certificates = [
  {
    id: 8,
    title: "AI Prompting for Automation Level III",
    issuer: "Advanced Institute of Technology × StackTrek",
    date: "2026-05-15",
    fileName: "AI Prompting for Automation Level III - Program Completion.pdf",
  },
  {
    id: 9,
    title: "Ensure Compliance with Data Privacy and Ethics",
    issuer: "Advanced Institute of Technology × StackTrek",
    date: "2026-05-13",
    fileName: "Ensure Compliance with Data Privacy and Ethics.pdf",
  },
  {
    id: 10,
    title: "Implement Basic Automation Techniques Using Artificial Intelligence (AI) Tools",
    issuer: "Advanced Institute of Technology × StackTrek",
    date: "2026-05-15",
    fileName: "Implement Basic Automation Techniques Using AI Tools.pdf",
  },
  {
    id: 11,
    title: "Utilize Generative AI",
    issuer: "Advanced Institute of Technology × StackTrek",
    date: "2026-05-13",
    fileName: "Utilize Generative AI.pdf",
  },
  {
    id: 1,
    title: "AI + You: Gemini for Developers",
    issuer: "Google",
    date: "2025-04-05",
    fileName: "Carl Janssen  S. Tampus - AI + You_ Gemini for Developers Certificate.pdf",
  },
  {
    id: 2,
    title: "Career Syntax: The Code for Resume and Interview Success",
    issuer: "Cebu Institute of Technology - University",
    date: "2025-11-15",
    fileName: "CARL JANSSEN TAMPUS-7475.pdf",
  },
  {
    id: 3,
    title: "Certificate of Participation (PromptQuest Hackathon)",
    issuer: "Proweaver, Inc.",
    date: "2025-09-19",
    fileName: "Carl Tampus.png",
  },
  {
    id: 4,
    title: "STEP UP Program — Certificate of Completion",
    issuer: "DICT Region VII",
    date: "2025-12-13",
    fileName: "StartupProgram.png",
  },
  {
    id: 5,
    title: "Certificate of Participation (CodeKada: The Online Hackathon)",
    issuer: "DevKada",
    date: "2026-05-09",
    fileName: "Carl Janssen S. Tampus - Codekada.png",
  },
  {
    id: 6,
    title: "AWS Academy Graduate – Cloud Architecting",
    issuer: "AWS Academy",
    date: "2025-12-03",
    fileName: "AWS_Academy_Graduate___Cloud_Architecting___Training_Badge_Badge20251203-31-osp6u.pdf",
  },
  {
    id: 7,
    title: "AWS Academy Graduate – Cloud Foundations",
    issuer: "AWS Academy",
    date: "2025-11-27",
    fileName: "AWS_Academy_Graduate___Cloud_Foundations___Training_Badge_Badge20251127-32-6lpt3v.pdf",
  },
]

const certificateHref = (fileName: string) => `/Certificates/${encodeURIComponent(fileName)}`

const projects = [
  {
    id: 6,
    title: "Koda — Internship & Issue Management Platform",
    description:
      "Platform for organizations to manage interns, assign them to batches, track attendance, and log issues in one place, with role-based access and GitHub integration that keeps issues and dashboards updated in real time.",
    imageUrl: "/ProjImages/koda.gif",
    videoUrl: "/ProjVideos/koda.mp4",
    category: "Web Development",
  },
  {
    id: 1,
    title: "Portfolio Website",
    description: "Responsive portfolio site with smooth animations and modern design",
    imageUrl: "/ProjImages/portfolio.gif",
    videoUrl: "/ProjVideos/portfolio-website.mp4",
    category: "Web Development",
  },
  {
    id: 2,
    title: "Surplus Vision — Multi-Team Analytics Dashboard",
    description:
      "Live analytics dashboard giving internal ops teams real-time visibility into KPIs, trends, and pipeline status with per-team layouts, secure auth, and full mobile responsiveness.",
    imageUrl: "/ProjImages/surplus-vision.gif",
    videoUrl: "/ProjVideos/surplus-vision.mp4",
    category: "Web Development",
  },
  {
    id: 9,
    title: "Surplus Fund Management System — Backend API & Analytics Engine",
    description:
      "NestJS backend that collects foreclosure and surplus-property leads from multiple sources, hands qualified ones to the sales CRM, and powers the analytics dashboard, with close to twenty rounds of tests and load-tested uploads.",
    imageUrl: "/ProjImages/surplus-fund.png",
    videoUrl: "/ProjVideos/surplus-fund.mp4",
    category: "Backend Development",
  },
  {
    id: 3,
    title: "Kul Joniel — Business Document & Quotation System",
    description:
      "Full document management platform for an air conditioning company to generate quotations, statements of account, completion reports, and letters, with OneDrive filing and print-ready PDFs/Excel exports.",
    imageUrl: "/ProjImages/bliss.gif",
    videoUrl: "/ProjVideos/kul-joniel.mp4",
    category: "Web Development",
  },
  {
    id: 4,
    title: "CampusEats Mobile App",
    description: "Mobile food delivery app interface with ordering flow and real-time updates.",
    imageUrl: "/ProjImages/campuseats.png",
    videoUrl: "/ProjVideos/campus-eats.mp4",
    category: "Mobile App",
  },
  {
    id: 5,
    title: "Lola's 80th Birthday — Digital Invitation & RSVP Platform",
    description:
      "Full-stack digital invitation site for a 200+ guest milestone birthday, with animated web invite, RSVP and attendance tracking, and synced guest photo/video uploads with a live event slideshow.",
    imageUrl: "/ProjImages/lola.gif",
    videoUrl: "/ProjVideos/lolas-80th.mp4",
    category: "Web Development",
  },
  {
    id: 7,
    title: "Mark Robert & Donabelle — Wedding Invitation Website",
    description:
      "Wedding invitation website that opens from a wax-sealed envelope to the couple's song, with a live countdown, venue directions, gallery, attire guide, FAQs, RSVPs, and guest video greetings that only the couple can view.",
    imageUrl: "/ProjImages/mark-robert-donabelle.webp",
    videoUrl: "/ProjVideos/mark-robert-donabelle.mp4",
    category: "Web Development",
  },
  {
    id: 8,
    title: "Maribel's 50th Birthday — Surprise Party Invitation Website",
    description:
      "Private invitation site for a surprise 50th birthday that asks guests to keep the secret, with the venue and one-tap directions, RSVPs with a message for the celebrant, a guest list, and greetings from guests who cannot attend.",
    imageUrl: "/ProjImages/maribels-50th.webp",
    videoUrl: "/ProjVideos/maribels-50th.mp4",
    category: "Web Development",
  },
]

const categories = ["All", ...new Set(projects.map((project) => project.category))]

export default function PortfolioGrid() {
  const [filter, setFilter] = useState("All")
  const [isCertificateOpen, setIsCertificateOpen] = useState(false)
  const [activeCertificateId, setActiveCertificateId] = useState<number | null>(null)
  const [activeVideoProject, setActiveVideoProject] = useState<(typeof projects)[number] | null>(null)

  const filteredProjects = filter === "All" ? projects : projects.filter((project) => project.category === filter)
  const activeCertificate = certificates.find((cert) => cert.id === activeCertificateId) ?? null
  const activeCertificateUrl = activeCertificate ? certificateHref(activeCertificate.fileName) : ""
  const activeCertificateIsPdf = (activeCertificate?.fileName ?? "").toLowerCase().endsWith(".pdf")

  return (
    <section id="work" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow mb-4">Portfolio</span>
          <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A selection of projects showcasing my technical skills and design expertise.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === category
                  ? "bg-primary text-primary-foreground shadow-[0_8px_20px_-8px_hsl(var(--primary)/0.7)] scale-105"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:scale-105"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="group glow-card glass-card rounded-3xl overflow-hidden"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.imageUrl || "/placeholder.svg"}
                    alt={project.title}
                    unoptimized={(project.imageUrl || "").toLowerCase().endsWith(".gif")}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                  {/* Persistent bottom gradient for legibility + category pill */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-background/80 backdrop-blur px-3 py-1 text-xs font-semibold text-primary">
                    {project.category}
                  </span>
                  {/* Description reveal on hover */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/75 backdrop-blur-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="text-white text-center px-6 font-medium">{project.description}</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm font-medium text-primary mb-1">{project.category}</div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{project.title}</h3>
                  <div className="flex flex-wrap items-center gap-4">
                  {project.videoUrl ? (
                    <button
                      type="button"
                      onClick={() => setActiveVideoProject(project)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <PlayIcon className="h-4 w-4" aria-hidden="true" />
                      Watch Video
                    </button>
                  ) : null}
                  <a
                    href="#contact"
                    className="group/link text-primary hover:underline inline-flex items-center"
                  >
                    View Project
                    <svg
                      className="w-4 h-4 ml-2 transition-transform duration-300 group-hover/link:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-foreground sm:text-3xl">
              <span className="text-gradient">Certificates</span>
            </h3>
            <p className="mt-3 text-base text-muted-foreground">
              A quick look at certifications and course completions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glow-card glass-card rounded-3xl overflow-hidden"
              >
                <div className="p-6 flex flex-col h-full">
                  <AcademicCapIcon className="h-8 w-8 text-primary mb-4" />
                  <div className="text-sm font-medium text-primary mb-2">{cert.issuer}</div>
                  <div className="text-lg font-semibold text-foreground leading-snug">{cert.title}</div>
                  {cert.date ? (
                    <div className="mt-2 text-sm text-muted-foreground">
                      Issued: {new Date(cert.date).toLocaleDateString()}
                    </div>
                  ) : null}

                  <div className="mt-6 flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCertificateId(cert.id)
                        setIsCertificateOpen(true)
                      }}
                      className="px-4 py-2 rounded-full text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      View
                    </button>
                    <a
                      href={certificateHref(cert.fileName)}
                      download
                      className="px-4 py-2 rounded-full text-sm font-medium transition-colors bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    >
                      Download
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <Dialog
          open={isCertificateOpen}
          onOpenChange={(open) => {
            setIsCertificateOpen(open)
            if (!open) setActiveCertificateId(null)
          }}
        >
          <DialogContent className="max-w-5xl w-[95vw]">
            <DialogHeader>
              <DialogTitle>{activeCertificate?.title ?? "Certificate"}</DialogTitle>
            </DialogHeader>

            {activeCertificate ? (
              <div className="w-full">
                {activeCertificateIsPdf ? (
                  <iframe
                    key={activeCertificateUrl}
                    src={activeCertificateUrl}
                    title={activeCertificate.title}
                    className="w-full h-[70vh] rounded-md border"
                  />
                ) : (
                  <div className="relative w-full h-[70vh] rounded-md border overflow-hidden bg-background">
                    <Image
                      src={activeCertificateUrl}
                      alt={activeCertificate.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                )}
              </div>
            ) : null}
          </DialogContent>
        </Dialog>

        <Dialog open={activeVideoProject !== null} onOpenChange={(open) => !open && setActiveVideoProject(null)}>
          <DialogContent className="max-w-5xl w-[95vw]">
            <DialogHeader>
              <DialogTitle>{activeVideoProject?.title ?? "Project video"}</DialogTitle>
            </DialogHeader>
            {activeVideoProject?.videoUrl ? (
              <video
                key={activeVideoProject.videoUrl}
                src={activeVideoProject.videoUrl}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[75vh] rounded-md border bg-black"
              />
            ) : null}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
