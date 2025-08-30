import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import InteractiveCharacterPlaceholder from '@/components/3d/interactive-character-placeholder';

const jobOpenings = [
  {
    title: 'Senior Blockchain Engineer',
    location: 'Remote (Global)',
    description: 'Lead the development of core protocol features and help scale the Cardano network for global impact.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'blockchain engineer'
  },
  {
    title: 'Developer Relations Advocate',
    location: 'Zurich, Switzerland',
    description: 'Engage with our developer community, create technical content, and foster a vibrant ecosystem of builders.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'developer community'
  },
  {
    title: 'Product Manager, Enterprise Solutions',
    location: 'Remote (EU Timezones)',
    description: 'Define and drive the roadmap for our enterprise-grade products, focusing on traceability and digital identity.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'enterprise solutions'
  },
];

export default function CareersSection() {
  return (
    <section id="careers" className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Join Our Mission</h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            We are looking for passionate individuals to help us build the future of finance and technology.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {jobOpenings.map((job) => (
            <Card key={job.title} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl bg-background/50 backdrop-blur-sm">
               <div className="h-48 w-full">
                <InteractiveCharacterPlaceholder imageSrc={job.image} data-ai-hint={job.aiHint} />
               </div>
              <CardHeader>
                <CardTitle>{job.title}</CardTitle>
                <CardDescription>{job.location}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{job.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
