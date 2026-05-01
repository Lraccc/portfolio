import Hero from "./components/Hero"
import TechStack from "./components/TechStack"
import PortfolioGrid from "./components/PortfolioGrid"
import Timeline from "./components/Timeline"
import DesignProcess from "./components/DesignProcess"
import Marquee from "./components/Marquee"
import ContactForm from "./components/ContactForm"

export default function Home() {
  return (
    <>
      <Hero />
      <TechStack />
      <PortfolioGrid />
      <DesignProcess />
      <Timeline />
      <Marquee />
      <ContactForm />
    </>
  )
}
