import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import style from './App.module.css'
import UnderConstruction from './sections/UnderConstruction'
import { LanguageProvider } from "./context/LanguageContext";

// Imports for the sections commented out below; restore them together.
// import Wave1 from './components/waves/Wave1'
// import Timeline from './sections/Timeline'
// import Projects from './sections/Projects'
// import Experience from './sections/Experience'
// import Skills from './sections/Skills'
// import Contact from './sections/Contact'
// import Footer from './sections/Footer'
// import Hobby from './sections/Hobby'
// import Test from './sections/Test';

function App() {

  return (
    <>
      <LanguageProvider>
        <Navbar/>
        <div className={style.mainContainer}>
          {/* <Test/>ddasdsa */}
          <Hero/>
          <UnderConstruction />
          {/* <Wave1/> */}
          {/* <Experience/>  */}
          {/* edu, work, github, skills */}
          {/* <Skills/>
          <Wave1 color='var(--dark-red)'/>
          <Projects/>
          <Wave1 color='var(--dark-red)'/>
          <Timeline/>
          <Wave1 color='var(--dark-red)'/>
          <Hobby/>
          <Wave1 color='var(--dark-red)'/>
          <Contact/>
          <Wave1 color='var(--dark-red)'/>
          <Footer/>  */}
        </div>
      </LanguageProvider>
    </>
  )
}

export default App