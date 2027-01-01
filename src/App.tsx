import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import PortfolioHome from './components/PortfolioHome';
import { AuthProvider } from './context/AuthContext';
import { ProfileProvider } from './context/ProfileContext';
import { AuthModal } from './components/AuthModal';

const GamePlatform = lazy(() => import('./components/GamePlatform'));
const SheetFlow = lazy(() => import('./components/SheetFlow'));
const EcomCalc = lazy(() => import('./components/EcomCalc'));
const WebAgentChat = lazy(() => import('./components/WebAgentChat'));
const PersonalNotebook = lazy(() => import('./components/PersonalNotebook'));
export default function App() {
  return (
    <AuthProvider>
      <ProfileProvider>
        <div className="min-h-screen bg-transparent selection:bg-indigo-100 selection:text-indigo-900 font-sans text-slate-900">
          <Suspense fallback={<div className="py-32 text-center text-slate-500" role="status">正在打开…</div>}>
            <Routes>
              <Route path="/" element={<PortfolioHome />} />
              <Route path="/game-platform" element={<GamePlatform />} />
              <Route path="/sheet-flow" element={<SheetFlow />} />
              <Route path="/ecom-calc" element={<EcomCalc />} />
              <Route path="/chat" element={<WebAgentChat />} />
              <Route path="/notebook" element={<PersonalNotebook />} />
            </Routes>
          </Suspense>
          <AuthModal />
        </div>
      </ProfileProvider>
    </AuthProvider>
  );
}
