import InteractiveCharacterPlaceholder from '@/components/3d/interactive-character-placeholder';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin } from 'lucide-react';

const events = [
  {
    title: 'Cardano Summit 2024',
    date: 'October 23-24, 2024',
    location: 'Dubai, UAE & Virtual',
    description: 'The flagship annual event for the Cardano ecosystem, bringing together builders, innovators, and leaders.',
    image: 'https://placehold.co/600x600.png',
    aiHint: 'blockchain summit'
  },
  {
    title: 'Workshop: Intro to Plutus V3',
    date: 'November 5, 2024',
    location: 'Online Webinar',
    description: 'A deep dive into the latest version of Cardano\'s smart contract language, with hands-on coding sessions.',
    image: 'https://placehold.co/600x600.png',
    aiHint: 'smart contract'
  },
  {
    title: 'Enterprise Blockchain Roundtable',
    date: 'December 2, 2024',
    location: 'London, UK',
    description: 'An exclusive event for business leaders to discuss the future of blockchain in enterprise applications.',
    image: 'https://placehold.co/600x600.png',
    aiHint: 'blockchain enterprise'
  },
];

export default function EventsSection() {
  return (
    <section id="events" className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Upcoming Events</h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Join us at our next event to learn more and connect with the community.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-y-24 gap-x-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div key={event.title} className="flex flex-col">
              <div className="mb-8 h-[300px] w-[300px] mx-auto">
                <InteractiveCharacterPlaceholder imageSrc={event.image} data-ai-hint={event.aiHint} />
              </div>
              <Card className="flex-grow flex flex-col mt-[-100px] pt-[100px] bg-background/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
                  <div className="flex items-center gap-4 pt-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                   <CardDescription>{event.description}</CardDescription>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">Learn More</Button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
