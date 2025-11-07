import './App.css'
import { Routes, Route , useLocation} from 'react-router'
import MainPage from './pages/MainPage'
import NotFound from './pages/NotFound'
import About from './pages/About'
import Support from './pages/Support'
import Reports from './pages/Reports'
//analytics part
import AnalyticsMain from './pages/AnalyticsMain'
//subparts
import AiPredictions from './pages/analytics/AiPredictions'
import Comperative from './pages/analytics/Comperative'
import Fundamental from './pages/analytics/Fundamental'
import Portfolio from './pages/analytics/Portfolio'
import Sentiment from './pages/analytics/Sentiment'
import Technical from './pages/analytics/Technical'

import FinancialHeader from './comps/FinancialHeader'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/dash/Dashboard'

function App() {
  const location = useLocation();

  // examplemenu'de header gösterilmesin
  const hideHeader = 
  location.pathname.startsWith('/login') ||
  location.pathname.startsWith('/dash') 
  
  return (
    <div className="app-container" style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Header - positioned fixed with highest z-index */}
      {!hideHeader && <FinancialHeader />}
      
      {/* Main content area - positioned absolutely to go under header */}
      <main 
        className="content-wrapper" 
        style={{ 
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1,
          minHeight: '100vh'
        }}
      >
        <Routes>
          <Route path='/' element={<MainPage/>}/>
          <Route path='/login' element={<LoginPage/>}/>
          <Route path="/dash" element={<Dashboard />} />
          <Route path="/about" element={<About />}/>
          <Route path="/support" element={<Support />}/>
          <Route path="/reports" element={<Reports />}/>
          <Route path="/analytics" element={<AnalyticsMain />}/>

          <Route path="/analytics/ai-predictions" element={<AiPredictions />}/>
          <Route path="/analytics/comparative" element={<Comperative />}/>
          <Route path="/analytics/fundamental" element={<Fundamental />}/>
          <Route path="/analytics/portfolio" element={<Portfolio />}/>
          <Route path="/analytics/sentiment" element={<Sentiment />}/>
          <Route path="/analytics/technical" element={<Technical />}/>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App