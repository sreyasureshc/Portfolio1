import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, BookOpen } from "lucide-react";

interface Publication {
  title: string;
  description: string;
  venue: string;
  date: string;
  doi?: string;
}

interface PublicationsSectionProps {
  publications: Publication[];
}

export default function PublicationsSection({ publications }: PublicationsSectionProps) {
  return (
    <section className="py-20 md:py-24 bg-muted/30" id="publications">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Publications & Research</h2>
        
        <div className="space-y-6">
          {publications.map((pub, index) => (
            <Card key={index} className="p-6 md:p-8 hover-elevate transition-all duration-300" data-testid={`card-publication-${index}`}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-semibold mb-2" data-testid={`text-pub-title-${index}`}>
                    {pub.title}
                  </h3>
                  
                  <p className="text-base text-muted-foreground mb-3">
                    {pub.venue} • {pub.date}
                  </p>
                  
                  <p className="text-base leading-relaxed mb-4" data-testid={`text-pub-description-${index}`}>
                    {pub.description}
                  </p>
                  
                  {pub.doi && (
                    <Button 
                      variant="outline" 
                      asChild
                      className="rounded-full"
                      data-testid={`button-read-paper-${index}`}
                    >
                      <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Read Paper
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
