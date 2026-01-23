import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import WexDesignSystem from './WexDesignSystem'
import HealthBenefitsDashboard from './pages/HealthBenefitsDashboard'
import BenefitsDashboardDraft from './pages/BenefitsDashboardDraft'
import BenefitsDashboardV2 from './pages/BenefitsDashboardV2'
import BenefitsDashboardV3 from './pages/BenefitsDashboardV3'
import BenefitsDashboardV4 from './pages/BenefitsDashboardV4'
import BenefitsDashboardV4_1 from './pages/BenefitsDashboardV4_1'
import BenefitsDashboardV4_2 from './pages/BenefitsDashboardV4_2'
import BenefitsDashboardV5 from './pages/BenefitsDashboardV5'
import BenefitsDashboardV5_1 from './pages/BenefitsDashboardV5_1'
import BenefitsDashboardV5_2 from './pages/BenefitsDashboardV5_2'
import BenefitsDashboardV5_2_1 from './pages/BenefitsDashboardV5_2_1'
import BenefitsDashboardDraftV2_2 from './pages/BenefitsDashboardDraftV2_2'
import BenefitsDashboardDraftV2_3 from './pages/BenefitsDashboardDraftV2_3'
import BenefitsDashboardV6 from './pages/BenefitsDashboardV6'
import Homepage from './pages/Homepage'
import DraftsIndex from './pages/DraftsIndex'
import WexViewNavigator from './components/ui/WexViewNavigator'
// Exploration pages
import ExplorationsIndex from './pages/explorations/ExplorationsIndex'
import ConceptTimeline from './pages/explorations/ConceptTimeline'
import ConceptSplitCanvas from './pages/explorations/ConceptSplitCanvas'
import ConceptReasoningEngine from './pages/explorations/ConceptReasoningEngine'
import ConceptCardStack from './pages/explorations/ConceptCardStack'
import ConceptCommandCenter from './pages/explorations/ConceptCommandCenter'
import AdaptiveFlowFullscreen from './pages/AdaptiveFlowFullscreen'
import HeroDashboardHomepageMock from './pages/HeroDashboardHomepageMock'
import BenefitsDashboardV5_1_OpenLoops from './pages/BenefitsDashboardV5_1_OpenLoops'
import './index.css'
// PrimeReact Icons
import 'primeicons/primeicons.css'
// WEX Custom Theme for PrimeReact
import './themes/wex-prime-theme.css'

// Simple App Router
const App = () => {
  const [view, setView] = useState('drafts-index')

  const views = [
    { id: 'drafts-index', label: 'All Drafts' },
    { id: 'explorations', label: 'Explorations' },
    { id: 'homepage', label: 'Homepage' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'draft', label: 'New Draft' },
    { id: 'draft-v2', label: 'Draft V2' },
    { id: 'draft-v2-1', label: 'Draft V2.1' },
    { id: 'draft-v2-2', label: 'Draft V2.2' },
    { id: 'draft-v2-3', label: 'Draft V2.3' },
    { id: 'draft-v3', label: 'Draft V3' },
    { id: 'draft-v4', label: 'Draft V4 (AI)' },
    { id: 'draft-v4-1', label: 'Draft V4.1' },
    { id: 'draft-v4-2', label: 'Draft V4.2' },
    { id: 'draft-v5', label: 'V5 AI-Forward' },
    { id: 'draft-v5-1', label: 'V5.1 Morphing' },
    { id: 'draft-v5-2', label: 'V5.2 Refined' },
    { id: 'draft-v6', label: 'V6 Segment' },
    { id: 'design-system', label: 'Design System' },
    // Exploration concepts
    { id: 'exploration-timeline', label: 'Timeline' },
    { id: 'exploration-split-canvas', label: 'Split Canvas' },
    { id: 'exploration-reasoning-engine', label: 'Reasoning Engine' },
    { id: 'exploration-card-stack', label: 'Card Stack' },
    { id: 'exploration-command-center', label: 'Command Center' },
    { id: 'assistant-fullscreen', label: 'Assistant (Fullscreen)' },
    { id: 'hero-mock', label: 'Hero Dashboard Mock' },
    { id: 'draft-v5-1-openloops', label: 'Adaptive Flow (Open Loops)' },
  ]

  const renderView = () => {
    switch (view) {
      case 'drafts-index':
        return <DraftsIndex onViewChange={setView} />
      case 'explorations':
        return <ExplorationsIndex onViewChange={setView} />
      case 'exploration-timeline':
        return <ConceptTimeline onViewChange={setView} />
      case 'exploration-split-canvas':
        return <ConceptSplitCanvas onViewChange={setView} />
      case 'exploration-reasoning-engine':
        return <ConceptReasoningEngine onViewChange={setView} />
      case 'exploration-card-stack':
        return <ConceptCardStack onViewChange={setView} />
      case 'exploration-command-center':
        return <ConceptCommandCenter onViewChange={setView} />
      case 'assistant-fullscreen':
        return <AdaptiveFlowFullscreen onViewChange={setView} />
      case 'hero-mock':
        return <HeroDashboardHomepageMock />
      case 'draft-v5-1-openloops':
        return <BenefitsDashboardV5_1_OpenLoops onViewChange={setView} />
      case 'homepage':
        return <Homepage />
      case 'dashboard':
        return <HealthBenefitsDashboard />
      case 'draft':
        return <BenefitsDashboardDraft />
      case 'draft-v2':
        return <BenefitsDashboardV2 />
      case 'draft-v2-1':
        return <BenefitsDashboardV5_2_1 />
      case 'draft-v2-2':
        return <BenefitsDashboardDraftV2_2 />
      case 'draft-v2-3':
        return <BenefitsDashboardDraftV2_3 />
      case 'draft-v3':
        return <BenefitsDashboardV3 />
      case 'draft-v4':
        return <BenefitsDashboardV4 />
      case 'draft-v4-1':
        return <BenefitsDashboardV4_1 />
      case 'draft-v4-2':
        return <BenefitsDashboardV4_2 />
      case 'draft-v5':
        return <BenefitsDashboardV5 />
      case 'draft-v5-1':
        return <BenefitsDashboardV5_1 />
      case 'draft-v5-2':
        return <BenefitsDashboardV5_2 />
      case 'draft-v6':
        return <BenefitsDashboardV6 />
      case 'design-system':
        return <WexDesignSystem />
      default:
        return <DraftsIndex onViewChange={setView} />
    }
  }

  return (
    <>
      {/* Simple "See All Drafts" button */}
      <WexViewNavigator 
        activeView={view} 
        onViewChange={setView} 
      />

      {renderView()}
    </>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
