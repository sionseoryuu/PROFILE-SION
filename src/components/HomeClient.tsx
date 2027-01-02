'use client';

import type { SiteData } from '@/types/database';
import { Navbar } from '@/components/sections/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { PricelistSection } from '@/components/sections/PricelistSection';
import { HowToOrderSection } from '@/components/sections/HowToOrderSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/sections/Footer';

export function HomeClient({ data }: { data: SiteData }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar brandName={data.settings.brand_name} />
      <main className="flex-1">
        <HeroSection settings={data.settings} />
        <AboutSection profile={data.profile} />
        <PortfolioSection categories={data.categories} projects={data.projects} />
        <ServicesSection services={data.services} />
        <PricelistSection
          packages={data.packages}
          addons={data.addons}
          settings={data.settings}
        />
        <HowToOrderSection settings={data.settings} />
        <TestimonialsSection testimonials={data.testimonials} />
        <FaqSection faqs={data.faqs} />
        <ContactSection
          settings={data.settings}
          services={data.services}
          packages={data.packages}
        />
      </main>
      <Footer settings={data.settings} />
    </div>
  );
}
