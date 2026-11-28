import { MotionConfig } from 'framer-motion';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { site } from './config/site';
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Loader />
      {site.demoMode && <p className="bg-cyan px-4 py-2 text-center text-sm font-semibold text-midnight">Demo concept: not an official CITY ELECTRICAL website. All content is sample.</p>}
      <Navbar />
      <main><Home /></main>
      <Footer />
    </MotionConfig>
  );
}
