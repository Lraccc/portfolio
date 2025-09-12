import Hero from "./components/Hero"
import AboutSection from "./components/WearYourStory"
import SkillsCarousel from "./components/FeatureCarousel"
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
      <AboutSection />
      <div id="skills">
        <SkillsCarousel />
      </div>
      <TechStack />
      <PortfolioGrid />
      <Timeline />
      <DesignProcess />
      <Marquee />
      <ContactForm />
    </>
  )
}
