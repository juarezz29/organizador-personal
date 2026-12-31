import { useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { AppSidebar } from './components/AppSidebar';
import { OceanScene } from './components/ocean/OceanScene';
import { SectionView } from './components/SectionView';
import { navigationItems, type SectionId } from './data/navigation';

function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentSection = navigationItems.find((item) => item.id === activeSection)!;

  const navigateTo = (section: SectionId) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <OceanScene section={activeSection} />
      <div className="app-shell ocean-app">
      <AppSidebar activeSection={activeSection} mobileOpen={mobileMenuOpen} onNavigate={navigateTo} onClose={() => setMobileMenuOpen(false)} />
      <div className="app-main">
        <AppHeader onMenuClick={() => setMobileMenuOpen(true)} />
        <main className="page-content" key={activeSection}><SectionView section={currentSection} onNavigate={navigateTo} /></main>
        <footer className="app-footer">Ocean Flow <span>·</span> Encuentra tu ritmo bajo la superficie</footer>
      </div>
      </div>
    </>
  );
}

export default App;
