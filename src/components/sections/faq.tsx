import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import InteractiveCharacterPlaceholder from '@/components/3d/interactive-character-placeholder';

const faqs = [
  {
    question: 'What is Cardano?',
    answer: 'Cardano is a third-generation, decentralized proof-of-stake (PoS) blockchain platform designed to be a more efficient alternative to proof-of-work (PoW) networks. It aims to provide a more scalable, secure, and sustainable ecosystem for decentralized applications (dApps) and smart contracts.',
  },
  {
    question: 'What is the role of the Cardano Foundation?',
    answer: 'The Cardano Foundation is an independent, Swiss-based not-for-profit organization. Our primary role is to oversee the development of the Cardano ecosystem, drive adoption, shape commercial standards, and ensure stakeholder empowerment. We work to make Cardano a global public digital infrastructure.',
  },
  {
    question: 'How does Cardano differ from other blockchains?',
    answer: 'Cardano is distinguished by its research-driven approach. Each stage of its development is peer-reviewed and based on scientific philosophy. Its unique Ouroboros proof-of-stake consensus protocol offers high security and energy efficiency compared to traditional proof-of-work systems.',
  },
  {
    question: 'How can I get involved with the Cardano community?',
    answer: 'There are many ways to get involved! You can join the official Cardano forum, participate in developer discussions, contribute to open-source projects on GitHub, or attend community events and the annual Cardano Summit. For non-technical users, simply using Cardano applications and providing feedback is invaluable.',
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Find answers to the most common questions about the Cardano ecosystem and our mission.
            </p>
            <Accordion type="single" collapsible className="mt-8 w-full">
              {faqs.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-left font-semibold">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="mt-8 lg:mt-0 h-[500px] w-[500px]">
            <InteractiveCharacterPlaceholder imageSrc="https://placehold.co/600x600.png" data-ai-hint="questions answers" />
          </div>
        </div>
      </div>
    </section>
  );
}
