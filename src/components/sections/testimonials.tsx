import InteractiveCharacterPlaceholder from '@/components/3d/interactive-character-placeholder';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';

const testimonials = [
  {
    quote: 'Working with the Cardano Foundation has been a game-changer for our supply chain integrity. Their expertise and the power of the Cardano blockchain have brought unparalleled transparency to our operations.',
    name: 'Jane Doe',
    title: 'CEO, AgriFuture Inc.',
    avatar: 'https://placehold.co/40x40.png',
  },
  {
    quote: 'The scalability and low transaction fees on Cardano allowed us to build a micro-lending platform that is accessible to everyone. The Foundation\'s support was crucial to our success.',
    name: 'John Smith',
    title: 'Founder, Impact-Fin',
    avatar: 'https://placehold.co/40x40.png',
  },
  {
    quote: 'As an academic institution, verifying credentials securely is paramount. Cardano\'s blockchain solution has streamlined our processes and eliminated fraud, thanks to the Foundation\'s guidance.',
    name: 'Dr. Emily Carter',
    title: 'University Registrar, Tech State University',
    avatar: 'https://placehold.co/40x40.png',
  },
  {
    quote: 'The developer tools and community support from the Cardano ecosystem are second to none. It made building our dApp a seamless experience.',
    name: 'Alex Johnson',
    title: 'Lead Developer, Decentralized Innovations',
    avatar: 'https://placehold.co/40x40.png',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
       <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-3">
          <div className="lg:col-span-1 h-[500px] w-full max-w-[500px] mx-auto">
             <InteractiveCharacterPlaceholder 
                imageSrc="https://placehold.co/600x600.png"
                data-ai-hint="happy partners"
              />
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">What Our Partners Say</h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Hear from the leaders who are building the future with us.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="p-6 bg-muted/50 backdrop-blur-sm border-0 shadow-none transition-all duration-300 hover:bg-muted/80 hover:shadow-md">
                  <CardContent className="p-0">
                    <blockquote className="text-muted-foreground">
                      <p>"{testimonial.quote}"</p>
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-x-4">
                      <Avatar>
                        <AvatarImage src={testimonial.avatar} data-ai-hint="person photo" />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-foreground">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.title}</div>
                      </div>
                    </figcaption>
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
