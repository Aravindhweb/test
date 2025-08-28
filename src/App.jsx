import { useState } from 'react'
import './App.css'
import SamratHero from './SamratHero.jsx'
import SamratPitchSection from './SamratPitchSection.jsx'
import TestimonialGrid from './TestimonialGrid.jsx'
import HighVoltageWorkshop from './HighVoltageWorkshop.jsx'
import BonusSection from './BonusSection.jsx'
import RibbonBanner from './RibbonBanner.jsx'
import FitCriteriaSection from './FitCriteriaSection.jsx'
import MentorSection from './MentorSection.jsx'
import FAQ from './FAQ.jsx'
import EntryBanner from './EntryBanner.jsx'
import BusinessResultsSection from './BusinessResultsSection.jsx'
import MoneyBackGuarantee from './MoneyBackGuarantee.jsx'
import Footer from './Footermain.jsx'
import AboutMentor from "./AboutMentor.jsx";
import "@fontsource/outfit";

// Import specific weights if needed
import "@fontsource/outfit/300.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/700.css";
import "@fontsource/outfit/800.css";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <SamratHero />
    <AboutMentor />
    <SamratPitchSection />
    <TestimonialGrid />
    <HighVoltageWorkshop />
    <BonusSection />
    <RibbonBanner />
    <FitCriteriaSection />
    <MentorSection />
    <EntryBanner />
    <MoneyBackGuarantee />
     <BusinessResultsSection />
     <Footer/>
    <FAQ />
    </>
  )
}

export default App
