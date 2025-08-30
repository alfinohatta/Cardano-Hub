import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

type InteractiveCharacterPlaceholderProps = {
  imageSrc: string;
  ['data-ai-hint']?: string;
};

export default function InteractiveCharacterPlaceholder({ imageSrc, 'data-ai-hint': aiHint }: InteractiveCharacterPlaceholderProps) {
  return (
    <div className="group perspective-1000 w-full h-full">
      <div className="relative w-full h-full transform-style-3d transition-transform duration-700 group-hover:scale-105 group-hover:rotate-y-4">
        <div className="animate-float-hyper-slow absolute inset-0 -rotate-y-4">
          <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/30 rounded-3xl shadow-2xl shadow-primary/20 overflow-hidden w-full h-full">
            <CardContent className="p-1 w-full h-full">
              <Image
                src={imageSrc}
                alt="3D Character Placeholder"
                width={600}
                height={600}
                className="rounded-2xl object-cover w-full h-full"
                data-ai-hint={aiHint}
              />
            </CardContent>
          </Card>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3/4 h-8 bg-black/60 rounded-full blur-3xl animate-float-shadow-hyper"></div>
        </div>
      </div>
    </div>
  );
}
