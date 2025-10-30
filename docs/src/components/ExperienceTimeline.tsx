import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar } from "lucide-react";

interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  dateRange: string;
  isCurrent: boolean;
  achievements: string[];
}

interface ExperienceTimelineProps {
  experiences: ExperienceItem[];
}

export default function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  return (
    <section className="py-20 md:py-32 bg-muted/30" id="experience">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Experience</h2>
        
        <div className="relative">
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                <div className="absolute left-0 md:left-8 top-6 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block" style={{ transform: 'translateX(-7.5px)' }} />
                
                <Card className="md:ml-20 p-6 md:p-8 hover-elevate transition-all duration-300" data-testid={`card-experience-${index}`}>
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-semibold mb-2" data-testid={`text-role-${index}`}>{exp.role}</h3>
                      <p className="text-lg text-foreground font-medium mb-2" data-testid={`text-company-${index}`}>{exp.company}</p>
                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {exp.dateRange}
                        </span>
                      </div>
                    </div>
                    {exp.isCurrent && (
                      <Badge variant="default" className="rounded-full">Current</Badge>
                    )}
                  </div>
                  
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex gap-2 text-base leading-relaxed">
                        <span className="text-primary mt-1.5">•</span>
                        <span data-testid={`text-achievement-${index}-${i}`}>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
