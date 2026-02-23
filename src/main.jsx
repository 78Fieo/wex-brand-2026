import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import DraftsIndex from './pages/DraftsIndex'
import WexViewNavigator from './components/ui/WexViewNavigator'
import AdaptiveFlowFullscreen from './pages/AdaptiveFlowFullscreen'
import AdaptiveFlowOpenLoops_ConceptCards from './pages/AdaptiveFlowOpenLoops_ConceptCards'
import './index.css'
import 'primeicons/primeicons.css'
import './themes/wex-prime-theme.css'

const App = () => {
  const [view, setView] = useState('drafts-index')

  const views = [
    { id: 'drafts-index', label: 'All Drafts' },
    { id: 'assistant-fullscreen', label: 'Assistant (Fullscreen)' },
    { id: 'adaptive-flow-openloops-concept-cards', label: 'Adaptive Flow (Open Loops) — Concept Cards' },
  ]

  const renderView = () => {
    switch (view) {
      case 'drafts-index':
        return <DraftsIndex onViewChange={setView} />
      case 'assistant-fullscreen':
        return <AdaptiveFlowFullscreen onViewChange={setView} />
      case 'adaptive-flow-openloops-concept-cards':
        return <AdaptiveFlowOpenLoops_ConceptCards onViewChange={setView} />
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
