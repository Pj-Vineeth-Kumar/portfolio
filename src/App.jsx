import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CvDownloadProvider } from "./components/CvDownloadModal.jsx";
import SeoManager from "./components/SeoManager.jsx";
import ScrollToHash from "./components/ScrollToHash.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Contact from "./pages/Contact.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <CvDownloadProvider>
        <SeoManager />
        <ScrollToHash />
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </CvDownloadProvider>
    </BrowserRouter>
  );
}
