import { useState } from 'react';
import { useLenis } from './hooks/useLenis';
import type { PreorderProductId } from './data/siteContent';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { LanguageToggle } from './components/LanguageToggle';
import { HeroSection } from './components/HeroSection';
import { ProofSection } from './components/ProofSection';
import { BenefitsSection } from './components/BenefitsSection';
import { ProductSection } from './components/ProductSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BlogSection } from './components/BlogSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { PreorderModal } from './components/PreorderModal';

function AppShell() {
  useLenis();

  const [preorderOpen, setPreorderOpen] = useState(false);
  const [preorderProduct, setPreorderProduct] = useState<PreorderProductId>('alfa-v1');

  function handleOpenPreorder(product: PreorderProductId = 'alfa-v1') {
    setPreorderProduct(product);
    setPreorderOpen(true);
  }

  return (
    <>
      <Navbar />
      <LanguageToggle />
      <main id="main">
        <HeroSection onOpenPreorder={handleOpenPreorder} />
        <ProofSection />
        <BenefitsSection />
        <ProductSection onOpenPreorder={handleOpenPreorder} />
        <GallerySection />
        <TestimonialsSection />
        <BlogSection />
        <FaqSection />
      </main>
      <Footer />
      <PreorderModal
        open={preorderOpen}
        initialProduct={preorderProduct}
        onClose={() => setPreorderOpen(false)}
      />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
