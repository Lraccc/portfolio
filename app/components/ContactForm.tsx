"use client"

import { motion } from "framer-motion"
import AuroraBackground from "./AuroraBackground"
import { Button } from "@/components/ui/button"
import { 
  FaFacebookMessenger, 
  FaInstagram, 
  FaTiktok, 
  FaTelegram, 
  FaViber,
  FaLinkedin,
  FaGithub,
  FaEnvelope
} from "react-icons/fa6"

type SocialLinkProps = {
  href: string
  icon: React.ReactNode
  label: string
  color: string
}

const SocialLink = ({ href, icon, label, color }: SocialLinkProps) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="block"
    >
      <Button 
        variant="outline" 
        className={`w-full flex items-center justify-center gap-2 h-14 text-lg ${color}`}
      >
        {icon}
        <span>{label}</span>
      </Button>
    </a>
  </motion.div>
)

export default function ContactForm() {
  // Replace these URLs with your actual social media/messaging links
  const socialLinks: SocialLinkProps[] = [
    {
      href: "https://www.facebook.com/carljanssen.tampus.3",  // facebook messenger
      icon: <FaFacebookMessenger className="text-[#00B2FF]" size={24} />,
      label: "Messenger",
      color: "hover:text-[#00B2FF] hover:border-[#00B2FF]"
    },
    {
      href: "https://instagram.com/yourusername",  //Instagram
      icon: <FaInstagram className="text-[#E1306C]" size={24} />,
      label: "Instagram",
      color: "hover:text-[#E1306C] hover:border-[#E1306C]"
    },
    {
      href: "https://www.tiktok.com/@yourusername",  // tiktok
      icon: <FaTiktok className="text-[#000000]" size={24} />,
      label: "TikTok",
      color: "hover:text-black hover:border-black"
    },
    {
      href: "viber://chat?number=+639666075989",  // viber
      icon: <FaViber className="text-[#7360F2]" size={24} />,
      label: "Viber",
      color: "hover:text-[#7360F2] hover:border-[#7360F2]"
    },
    {
      href: "https://t.me/Carltampus",  // telegram
      icon: <FaTelegram className="text-[#0088cc]" size={24} />,
      label: "Telegram",
      color: "hover:text-[#0088cc] hover:border-[#0088cc]"
    },
    {
      href: "https://www.linkedin.com/in/carl-janssen-seismundo-tampus-614160366/",  // LinkedIn profile
      icon: <FaLinkedin className="text-[#0077B5]" size={24} />,
      label: "LinkedIn",
      color: "hover:text-[#0077B5] hover:border-[#0077B5]"
    },
    {
      href: "https://github.com/Lraccc",  // GitHub profile
      icon: <FaGithub className="text-[#333]" size={24} />,
      label: "GitHub",
      color: "hover:text-[#333] hover:border-[#333]"
    },
    {
      href: "mailto:your.carljtampus.com",  // email address
      icon: <FaEnvelope className="text-[#D44638]" size={24} />,
      label: "Email",
      color: "hover:text-[#D44638] hover:border-[#D44638]"
    },
  ]

  return (
    <section id="contact" className="relative isolate overflow-hidden py-20">
      <AuroraBackground />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="eyebrow mb-4">Contact</span>
          <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl mb-4">
            <span className="text-gradient">Let's Connect</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Have a project in mind? Reach out to me through any of these platforms and let's discuss how we can bring your ideas to life.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {socialLinks.map((link, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <SocialLink {...link} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
