import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Achievements from './components/Achievements';
import ResumeSection from './components/ResumeSection';
import GitHubSection from './components/GitHubSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showResume, setShowResume] = useState(false);

  const handleViewResume = () => {
    setShowResume(true);
    document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="dark min-h-screen">
      {/* Animated background */}
      <div className="noise-bg grid-bg" aria-hidden="true" />

      {/* Navigation */}
      <Navbar onViewResume={handleViewResume} />

      {/* Main Content */}
      <main>
        <Hero onViewResume={handleViewResume} />
        <About />
        <Skills />
        <Projects onOpenProject={setSelectedProject} />
        <Timeline />
        <Achievements />
        <ResumeSection isVisible={showResume} onToggleVisible={setShowResume} />
        <GitHubSection />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
