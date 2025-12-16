import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Concept } from './components/Concept';
import { About } from './components/About';
import { WhatWeDo } from './components/WhatWeDo';
import { Timeline } from './components/Timeline';
import { Journal } from './components/Journal';
import { Materials } from './components/Materials';
import { Footer } from './components/Footer';

function App() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden selection:bg-mapeia-green selection:text-white">
      <Header />
      <Hero />
      <Concept />
      <About />
      <WhatWeDo />
      <Timeline />
      <Journal />
      <Materials />
      <Footer />
    </main>
  );
}

export default App;