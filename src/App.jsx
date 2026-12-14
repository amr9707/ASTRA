import { Navigate, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/layout/ScrollToTop.jsx';
import SunPage from './pages/SunPage.jsx';
import MilkyWayPage from './pages/MilkyWayPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* There is no separate home page yet, so the root opens the Sun page */}
        <Route path="/" element={<Navigate to="/sun" replace />} />
        <Route path="/sun" element={<SunPage />} />
        <Route path="/milky-way" element={<MilkyWayPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
