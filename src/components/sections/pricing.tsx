import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import InteractiveCharacterPlaceholder from '@/components/3d/interactive-character-placeholder';

const tiers = [
  {
    name: 'Starter',
    price: 'Consultation',
    description: 'For startups and small teams exploring blockchain integration.',
    features: ['Initial consultation', 'Feasibility study', 'Basic technical support'],
    cta: 'Request a Quote',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'startup rocket'
  },
  {
    name: 'Professional',
    price: 'Project-Based',
    description: 'For businesses ready to build and deploy a proof-of-concept.',
    features: ['Dedicated project manager', 'Custom smart contract development', 'Testnet deployment', 'Priority support'],
    cta: 'Start a Project',
    featured: true,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'professional business'
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large-scale organizations requiring bespoke, end-to-end solutions.',
    features: ['Full-scale DApp development', 'Mainnet deployment & management', 'Regulatory compliance guidance', '24/7 dedicated support'],
    cta: 'Contact Sales',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'enterprise building'
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Tailored Enterprise Solutions</h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Flexible plans designed to help your organization leverage the power of Cardano.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col overflow-hidden bg-background/50 backdrop-blur-sm ${tier.featured ? 'border-primary shadow-2xl' : ''}`}>
               <div className="h-48 w-full">
                <InteractiveCharacterPlaceholder imageSrc={tier.image} data-ai-hint={tier.aiHint} />
               </div>
              <CardHeader className="flex-grow">
                <div className="flex justify-between">
                  <CardTitle>{tier.name}</CardTitle>
                   {tier.featured && <div className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Popular</div>}
                </div>
                <p className="text-3xl font-bold tracking-tight text-foreground">{tier.price}</p>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="mr-2 h-4 w-4 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.featured ? 'default' : 'outline'}>{tier.cta}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
