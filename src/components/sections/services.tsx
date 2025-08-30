import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock, Recycle, ShieldCheck, Zap } from 'lucide-react';
import InteractiveCharacterPlaceholder from '../3d/interactive-character-placeholder';

const services = [
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Traceability & Authenticity',
    description: 'Implement transparent supply chains and verify product provenance with immutable records on the Cardano blockchain.',
  },
  {
    icon: <Lock className="h-8 w-8 text-primary" />,
    title: 'Tailored Enterprise Solutions',
    description: 'We develop custom blockchain solutions to address specific business challenges, from digital identity to secure data management.',
  },
  {
    icon: <Recycle className="h-8 w-8 text-primary" />,
    title: 'Sustainability & Social Impact',
    description: 'Leverage Cardano to build verifiable systems for impact investing, carbon credit tracking, and transparent governance.',
  },
   {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: 'Protocol Integration',
    description: 'Seamlessly integrate your existing systems with the Cardano protocol for enhanced security and efficiency.',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
           <div className="h-[500px] w-[500px]">
              <InteractiveCharacterPlaceholder imageSrc="https://placehold.co/600x600.png" data-ai-hint="innovation blockchain" />
           </div>
          <div>
            <div className="text-left">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Driving Innovation with Blockchain</h2>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">
                We provide the expertise and tools to help organizations harness the transformative power of Cardano.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {services.map((service) => (
                <Card key={service.title} className="bg-background/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <CardHeader>
                    {service.icon}
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="mb-2 text-lg">{service.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
