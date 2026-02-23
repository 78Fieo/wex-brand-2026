import React, { useState, useEffect } from 'react';
import {
  Palette, Type, Navigation, Component, LayoutGrid, Layers, Sparkles, Monitor, Mail,
  Fingerprint, Rocket, Square, FormInput, PanelTop, Table2, MessageSquare, SidebarOpen, MousePointerClick,
  Accessibility, Play
} from 'lucide-react';
import wexLogoRed from './assets/wex_logo_red.svg';
import {
  DSColors,
  DSTypography,
  DSNavigation,
  DSComponents,
  DSButtons,
  DSCards,
  DSForms,
  DSOverlays,
  DSDataDisplay,
  DSFeedback,
  DSNavExtended,
  DSInteractive,
  DSAccessibility,
  DSMotion,
  DSGlass,
  DSFloating,
  DSBrandDna,
  DSExplorations,
  DSDashboard,
  DSFooter,
} from './design-system';

const SECTIONS = [
  { id: 'colors', label: 'Colors', icon: Palette },
  { id: 'typography', label: 'Typography', icon: Type },
  { id: 'navigation', label: 'Navigation', icon: Navigation },
  { id: 'components', label: 'Components', icon: Component },
  { id: 'buttons', label: 'Buttons', icon: Square },
  { id: 'cards', label: 'Cards', icon: LayoutGrid },
  { id: 'forms', label: 'Forms', icon: FormInput },
  { id: 'overlays', label: 'Overlays', icon: PanelTop },
  { id: 'data-display', label: 'Data Display', icon: Table2 },
  { id: 'feedback', label: 'Feedback', icon: MessageSquare },
  { id: 'nav-extended', label: 'Nav Extended', icon: SidebarOpen },
  { id: 'interactive', label: 'Interactive', icon: MousePointerClick },
  { id: 'accessibility', label: 'Accessibility', icon: Accessibility },
  { id: 'motion', label: 'Motion', icon: Play },
  { id: 'glass', label: 'Glass Stack', icon: Layers },
  { id: 'floating', label: 'Floating UI', icon: Sparkles },
  { id: 'brand-dna', label: 'Brand DNA', icon: Fingerprint },
  { id: 'explorations', label: '2026 Explorations', icon: Rocket },
  { id: 'dashboard', label: 'Dashboard', icon: Monitor },
  { id: 'footer', label: 'Footer', icon: Mail },
];

const SECTION_IDS = SECTIONS.map((s) => s.id);

function hashToSection(hash) {
  const id = (hash || '').replace(/^#/, '').trim();
  return SECTION_IDS.includes(id) ? id : null;
}

const SECTION_MAP = {
  colors: DSColors,
  typography: DSTypography,
  navigation: DSNavigation,
  components: DSComponents,
  buttons: DSButtons,
  cards: DSCards,
  forms: DSForms,
  overlays: DSOverlays,
  'data-display': DSDataDisplay,
  feedback: DSFeedback,
  'nav-extended': DSNavExtended,
  interactive: DSInteractive,
  accessibility: DSAccessibility,
  motion: DSMotion,
  glass: DSGlass,
  floating: DSFloating,
  'brand-dna': DSBrandDna,
  explorations: DSExplorations,
  dashboard: DSDashboard,
  footer: DSFooter,
};

const WexDesignSystem = () => {
  const [currentSection, setCurrentSection] = useState(() => hashToSection(window.location.hash) || 'colors');

  useEffect(() => {
    const onHashChange = () => {
      const id = hashToSection(window.location.hash);
      if (id) setCurrentSection(id);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const goToSection = (id) => {
    setCurrentSection(id);
    window.location.hash = id;
  };

  const SectionContent = SECTION_MAP[currentSection];
  if (!SectionContent) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FDFDFF] to-[#F0F4FF] font-sans text-[#172DA1]">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-[#E1E8FF]/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <img src={wexLogoRed} alt="WEX Logo" className="h-6" />
              <div>
                <h1 className="text-xl font-bold tracking-tight text-[#172DA1]">WEX <span className="text-[#7A87B2] font-normal">Design System</span></h1>
                <p className="text-xs text-[#5D688C]">2026 Brand Guidelines</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 text-xs text-[#5D688C]">
              <span className="px-3 py-1 bg-[#EDF1FF] rounded-full font-medium">v2.0</span>
              <span>Effortless · Innovative · Human</span>
            </div>
          </div>
          <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
            {SECTIONS.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => goToSection(section.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                    currentSection === section.id
                      ? 'bg-[#172DA1] text-white shadow-md'
                      : 'text-[#5D688C] hover:bg-[#EDF1FF] hover:text-[#172DA1]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {section.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <SectionContent />
      </div>
    </div>
  );
};

export default WexDesignSystem;
