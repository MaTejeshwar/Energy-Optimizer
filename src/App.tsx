import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Blocks from './pages/Blocks';
import Analytics from './pages/Analytics';
import AIInsights from './pages/AIInsights';
import Leaderboard from './pages/Leaderboard';
import Login from './pages/Login';
import Settings from './pages/Settings';
import LoadingScreen from './components/LoadingScreen';

function AppContent() {
  const location = useLocation();
  const isLogin = location.pathname === '/login';

  return (
    <div className="flex h-screen overflow-hidden">
      {!isLogin && <Sidebar />}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {!isLogin && <Header />}
        <main className="flex-1 overflow-y-auto p-6 bg-transparent">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <Routes location={location}>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<Dashboard />} />
                <Route path="/blocks" element={<Blocks />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/insights" element={<AIInsights />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading sequence for effect
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <Router>
      <AppContent />
    </Router>
  );
}
