import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Background } from './pages/Background';
import { Causes } from './pages/Causes';
import { Campaign } from './pages/Campaign';
import { Prut } from './pages/Prut';
import { Peace } from './pages/Peace';
import { Aftermath } from './pages/Aftermath';
import { MapPage } from './pages/MapPage';
import { PeoplePage } from './pages/PeoplePage';
import { GalleryPage } from './pages/GalleryPage';
import { TimelinePage } from './pages/TimelinePage';
import { QuizPage } from './pages/QuizPage';
import { Sources } from './pages/Sources';
import { NotFound } from './pages/NotFound';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

// GitHub Pages serves route folders with a trailing slash. React Router's
// explicit routes do not match that form, so normalise it before rendering.
function NormalizeTrailingSlash() {
  const location = useLocation();
  if (location.pathname !== '/' && location.pathname.endsWith('/')) {
    const next = `${location.pathname.replace(/\/+$/, '')}${location.search}${location.hash}`;
    return <Navigate to={next} replace />;
  }
  return null;
}

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <NormalizeTrailingSlash />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/background" element={<Background />} />
          <Route path="/causes" element={<Causes />} />
          <Route path="/campaign" element={<Campaign />} />
          <Route path="/prut" element={<Prut />} />
          <Route path="/peace" element={<Peace />} />
          <Route path="/aftermath" element={<Aftermath />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/people" element={<PeoplePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/sources" element={<Sources />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
