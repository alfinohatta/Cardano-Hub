import InteractiveCharacterPlaceholder from '@/components/3d/interactive-character-placeholder';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="lg:pr-8">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Who We Are: Pioneering a Secure and Scalable Future
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              The Cardano Foundation is an independent, Swiss-based not-for-profit organization dedicated to advancing the public digital infrastructure of the Cardano blockchain. Our core mission is to drive adoption, shape standards, and ensure stakeholder empowerment for a new generation of decentralized applications.
            </p>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              We collaborate with institutions, businesses, regulators, and policymakers to unlock blockchain's potential across diverse industries. By fostering a robust and resilient ecosystem, we aim to create a secure, transparent, and equitable digital future for everyone.
            </p>
          </div>
          <div className="w-[500px] h-[500px] mx-auto">
            <InteractiveCharacterPlaceholder imageSrc="https://placehold.co/600x600.png" data-ai-hint="futuristic secure" />
          </div>
        </div>
      </div>
    </section>
  );
}
