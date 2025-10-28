import './App.css'
import { Routes, Route , useLocation} from 'react-router'
import MainPage from './pages/MainPage'
import NotFound from './pages/NotFound'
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


          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App