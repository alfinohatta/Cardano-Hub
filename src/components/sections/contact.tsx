import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import InteractiveCharacterPlaceholder from '@/components/3d/interactive-character-placeholder';
import { Github, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
           <div className="rounded-2xl overflow-hidden h-[600px] w-full">
            <InteractiveCharacterPlaceholder 
                imageSrc="https://placehold.co/600x800.png"
                data-ai-hint="contact abstract"
            />
          </div>
          <div className="bg-background/50 backdrop-blur-sm p-8 sm:p-12 rounded-2xl shadow-lg">
             <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Get In Touch</h2>
             <p className="mt-4 text-lg leading-8 text-muted-foreground">
                Whether you have a question, a project proposal, or just want to say hello, we'd love to hear from you.
             </p>
            <form action="#" method="POST" className="mt-8 space-y-6">
              <div>
                <Label htmlFor="name" className="text-foreground">Full Name</Label>
                <Input type="text" id="name" name="name" className="mt-2" placeholder="Your Name" />
              </div>
              <div>
                <Label htmlFor="email" className="text-foreground">Email Address</Label>
                <Input type="email" id="email" name="email" className="mt-2" placeholder="you@example.com" />
              </div>
              <div>
                <Label htmlFor="message" className="text-foreground">Message</Label>
                <Textarea id="message" name="message" rows={5} className="mt-2" placeholder="Your message..." />
              </div>
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
             <div className="mt-12 border-t border-border pt-8">
                <h3 className="text-lg font-semibold text-foreground">Contact Information</h3>
                <div className="mt-4 space-y-3 text-muted-foreground">
                    <p className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-primary" />
                        <span>contact@cardanofoundation.org</span>
                    </p>
                    <p className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-primary" />
                        <span>+41 41 720 45 60</span>
                    </p>
                    <p className="flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-primary" />
                        <span>Gubelstrasse 24, 6300 Zug, Switzerland</span>
                    </p>
                </div>
                <div className="mt-6 flex space-x-4">
                    <Button variant="outline" size="icon" asChild>
                        <a href="#" aria-label="Twitter">
                            <Twitter className="h-5 w-5" />
                        </a>
                    </Button>
                    <Button variant="outline" size="icon" asChild>
                        <a href="#" aria-label="LinkedIn">
                            <Linkedin className="h-5 w-5" />
                        </a>
                    </Button>
                    <Button variant="outline" size="icon" asChild>
                         <a href="#" aria-label="GitHub">
                            <Github className="h-5 w-5" />
                        </a>
                    </Button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
