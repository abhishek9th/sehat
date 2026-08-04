import { useState } from 'react';
import SiteHeader from './components/landing/SiteHeader';
import TipsTicker from './components/landing/TipsTicker';
import Hero from './components/landing/Hero';
import TopicsSection from './components/landing/TopicsSection';
import GallerySection from './components/landing/GallerySection';
import HelplineSection from './components/landing/HelplineSection';
import SiteFooter from './components/landing/SiteFooter';
import Chatbot from './components/landing/Chatbot';

function App() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-white text-text-dark">
      <SiteHeader />
      <TipsTicker />
      <main>
        <Hero onAsk={() => setChatOpen(true)} />
        <TopicsSection />
        <GallerySection />
        <HelplineSection />
      </main>
      <SiteFooter />
      <Chatbot open={chatOpen} onOpenChange={setChatOpen} />
    </div>
  );
}

export default App;
