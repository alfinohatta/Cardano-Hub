import { Button } from '@/components/ui/button';
import InteractiveCharacterPlaceholder from '@/components/3d/interactive-character-placeholder';
import { ArrowRight, PlayCircle } from 'lucide-react';

export default function HomeSection() {
  return (
    <section id="home" className="relative overflow-hidden py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 items-center gap-x-8 gap-y-16 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              Advancing Cardano as Public Digital Infrastructure
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              The Cardano Foundation is dedicated to fostering a secure, sustainable, and transparent blockchain ecosystem for a global community of innovators, businesses, and users.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-4 lg:justify-start">
              <Button size="lg" asChild>
                <a href="#about">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#services">
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Watch Demo
                </a>
              </Button>
            </div>
          </div>
          <div className="relative lg:mt-0 h-[500px] w-[500px] mx-auto">
             <InteractiveCharacterPlaceholder imageSrc="https://placehold.co/600x600.png" data-ai-hint="digital infrastructure" />
          </div>
        </div>
      </div>
    </section>
  );
}
