import { Navbar } from './components/Navbar';
import { StampBorders } from './components/StampBorders';
import { Hero } from './components/Hero';
import { WorkbenchMat } from './components/WorkbenchMat';
import { SelectedProjects } from './components/SelectedProjects';
import { AboutAndExperience } from './components/AboutAndExperience';
import { SkillsAndCredentials } from './components/SkillsAndCredentials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#212121] text-[#F5ECE3] xl:px-14">
      <div className="noise-overlay" aria-hidden="true" />
      <StampBorders />
      <Navbar />
      <main>
        <Hero />
        <WorkbenchMat />
        <SelectedProjects />
        <AboutAndExperience />
        <SkillsAndCredentials />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
