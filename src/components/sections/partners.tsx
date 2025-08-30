import Image from 'next/image';
import InteractiveCharacterPlaceholder from '../3d/interactive-character-placeholder';

const partners = [
  { name: 'Nexus Innovations', image: 'https://placehold.co/400x300.png', aiHint: 'nexus innovation' },
  { name: 'Quantum Ledger Inc.', image: 'https://placehold.co/400x300.png', aiHint: 'quantum ledger' },
  { name: 'Veritas Chain', image: 'https://placehold.co/400x300.png', aiHint: 'veritas chain' },
  { name: 'Apex Digital', image: 'https://placehold.co/400x300.png', aiHint: 'apex digital' },
  { name: 'Momentum Labs', image: 'https://placehold.co/400x300.png', aiHint: 'momentum labs' },
  { name: 'CertifyMe', image: 'https://placehold.co/400x300.png', aiHint: 'certifyme logo' },
];

export default function PartnersSection() {
  return (
    <section id="partners" className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Valued Partners</h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            We are proud to collaborate with leading organizations to drive blockchain innovation.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner) => (
            <div key={partner.name} className="flex flex-col items-center justify-center gap-4 rounded-lg bg-muted/50 backdrop-blur-sm p-6 transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="h-20 w-full">
                <InteractiveCharacterPlaceholder imageSrc={partner.image} data-ai-hint={partner.aiHint} />
              </div>
              <p className="text-center font-semibold text-foreground">{partner.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
