import InteractiveCharacterPlaceholder from '@/components/3d/interactive-character-placeholder';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const collections = [
  {
    title: 'Supply Chain Traceability',
    description: 'Partnering with agricultural firms to provide transparent, farm-to-table tracking for premium goods.',
    image: 'https://placehold.co/600x600.png',
    aiHint: 'supply chain'
  },
  {
    title: 'Digital Identity in Education',
    description: 'A pilot program with universities to issue and verify academic credentials on the blockchain, preventing fraud.',
    image: 'https://placehold.co/600x600.png',
    aiHint: 'digital identity'
  },
  {
    title: 'Sustainable Impact Reporting',
    description: 'Working with NGOs to create a verifiable system for tracking donations and measuring environmental project outcomes.',
    image: 'https://placehold.co/600x600.png',
    aiHint: 'sustainable impact'
  },
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Impactful Collaborations</h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Discover how Cardano is transforming industries through real-world applications.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-y-16 gap-x-8 md:grid-cols-2 lg:grid-cols-3">
          {collections.map((item) => (
            <div key={item.title}>
              <div className="w-[300px] h-[300px] mx-auto">
                <InteractiveCharacterPlaceholder imageSrc={item.image} data-ai-hint={item.aiHint} />
              </div>
              <Card className="mt-[-80px] pt-[80px] bg-transparent border-0 shadow-none">
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.description}</CardDescription>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
