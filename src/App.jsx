import { useRef, useState } from "react";
import AmbientOrbs from "./components/AmbientOrbs";
import FallingPetals from "./components/FallingPetals";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import ProjectModal from "./components/ProjectModal";
import ResumeModal from "./components/ResumeModal";
import Toast from "./components/Toast";
import { projectsData } from "./data/projects";
import { EMAIL } from "./data/constants";
import { copyText } from "./utils/copyText";

export default function App() {
  const [orbs, setOrbs] = useState({ pink: {}, cyan: {} });
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState({
    visible: false,
    message: "Copied to clipboard!",
  });
  const toastTimer = useRef(null);

  // Same behaviour as the original setGlowTheme(): each theme only touches the
  // properties it sets, the rest keeps its previous inline value.
  const handleGlowChange = (theme) => {
    setOrbs((prev) => {
      if (theme === "pink") {
        return {
          pink: { ...prev.pink, opacity: "1", transform: "scale(1.2)" },
          cyan: { ...prev.cyan, opacity: "0.5" },
        };
      }
      if (theme === "cyan") {
        return {
          cyan: { ...prev.cyan, opacity: "1", transform: "scale(1.25)" },
          pink: { ...prev.pink, opacity: "0.45" },
        };
      }
      return {
        pink: { ...prev.pink, opacity: "0.6" },
        cyan: { ...prev.cyan, opacity: "0.6" },
      };
    });
  };

  const showToast = (message) => {
    clearTimeout(toastTimer.current);
    setToast({ visible: true, message });
    toastTimer.current = setTimeout(() => {
      setToast((t) => ({ ...t, visible: false }));
    }, 3000);
  };

  const handleCopyEmail = async () => {
    await copyText(EMAIL);
    showToast(`Copied: ${EMAIL}`);
  };

  const selectedProject =
    projectsData.find((p) => p.id === selectedProjectId) || null;

  return (
    <>
      <AmbientOrbs orbs={orbs} />
      <FallingPetals />

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main className="relative z-10">
        <Hero onCopyEmail={handleCopyEmail} onGlowChange={handleGlowChange} />
        <Projects onSelectProject={setSelectedProjectId} />
        <Experience />
        <Skills />
        <Contact onCopyEmail={handleCopyEmail} />
      </main>

      {/* Modals & toast live outside <main> so they stack above the sticky header */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onCopyEmail={handleCopyEmail}
      />
      <Toast visible={toast.visible} message={toast.message} />
    </>
  );
}
