import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HardwareCollection } from './components/HardwareCollection';
import { EngineeringSection } from './components/EngineeringSection';
import { ExpressCheckout } from './components/ExpressCheckout';
import { Footer } from './components/Footer';
import { PRODUCT_TIERS, type TierId } from './data/products';

export function App() {
  const [selectedTierId, setSelectedTierId] = useState<TierId>('single');

  const activeTier =
    PRODUCT_TIERS.find((tier) => tier.id === selectedTierId) ?? PRODUCT_TIERS[0];

  return (
    <div id="top" className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar activePrice={activeTier.price} />
      <main>
        <HeroSection selectedPrice={activeTier.price} />
        <HardwareCollection
          selectedTierId={selectedTierId}
          onSelectTier={setSelectedTierId}
        />
        <EngineeringSection />
        <ExpressCheckout
          selectedTierId={selectedTierId}
          onSelectTier={setSelectedTierId}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
