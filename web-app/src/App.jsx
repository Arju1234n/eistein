import Layout from './components/layout/Layout';
import Hero from './components/features/Hero';
import Countdown from './components/features/Countdown';
import Memories from './components/features/Memories';
import WishWall from './components/features/WishWall';
import IntroOverlay from './components/features/IntroOverlay';
import Background from './components/layout/Background';
import AudioPlayer from './components/features/AudioPlayer';
import MagneticCursor from './components/common/MagneticCursor';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Hide default cursor on desktop
    if (window.innerWidth >= 768) {
      document.body.style.cursor = 'none';
    }
  }, []);

  return (
    <>
      <MagneticCursor />
      <IntroOverlay />
      <Layout>
        <Background />
        <Hero />
        <Countdown />
        <Memories />
        <WishWall />
      </Layout>
      <AudioPlayer />
    </>
  );
}

export default App;
