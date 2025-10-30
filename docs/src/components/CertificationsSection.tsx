import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award } from "lucide-react";

interface CertificationsSectionProps {
  certifications: string[];
}

export default function CertificationsSection({ certifications }: CertificationsSectionProps) {
  return (
    <section className="py-20 md:py-24" id="certifications">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Certifications</h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {certifications.map((cert, index) => (
            <Card 
              key={index} 
              className="p-4 md:p-6 hover-elevate transition-all duration-300 flex items-start gap-3"
              data-testid={`card-certification-${index}`}
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm md:text-base leading-relaxed" data-testid={`text-certification-${index}`}>{cert}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
