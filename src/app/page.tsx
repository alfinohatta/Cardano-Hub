import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HomeSection from '@/components/sections/home';
import AboutSection from '@/components/sections/about';
import ServicesSection from '@/components/sections/services';
import CollectionsSection from '@/components/sections/collections';
import PricingSection from '@/components/sections/pricing';
import TestimonialsSection from '@/components/sections/testimonials';
import PartnersSection from '@/components/sections/partners';
import EventsSection from '@/components/sections/events';
import FaqSection from '@/components/sections/faq';
import CareersSection from '@/components/sections/careers';
import ContactSection from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="fixed inset-0 -z-10 h-full w-full bg-gradient-to-br from-indigo-50 via-white to-sky-100 animate-background-pan bg-200%" />
      <div className="fixed inset-0 -z-20 h-full w-full bg-background bg-[radial-gradient(circle_at_center,#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] animate-pulse-slow" />
      <div className="fixed -bottom-1/2 left-0 right-0 -z-10 h-1/2 w-full rounded-t-full bg-gradient-to-t from-primary/10 via-primary/5 to-transparent blur-3xl animate-float-hyper-slow" />
      <div className="fixed -top-1/4 left-1/4 -z-10 h-1/2 w-1/2 rounded-full bg-gradient-to-br from-primary/10 via-accent/5 to-transparent opacity-50 animate-pulse-slow [animation-delay:-4s]" />
      <div className="fixed top-1/2 right-1/4 -z-10 h-1/4 w-1/2 rounded-full bg-gradient-to-tl from-destructive/5 via-transparent to-transparent opacity-30 animate-pulse-slow [animation-delay:-2s]" />

      <Header />
      <main className="flex-1">
        <HomeSection />
        <AboutSection />
        <ServicesSection />
        <CollectionsSection />
        <PricingSection />
        <TestimonialsSection />
        <PartnersSection />
        <EventsSection />
        <FaqSection />
        <CareersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
