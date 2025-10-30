import { Card } from "@/components/ui/card";
import { GraduationCap, Calendar, Award } from "lucide-react";

interface Education {
  degree: string;
  institution: string;
  location: string;
  dateRange: string;
  gpa: string;
}

interface EducationSectionProps {
  education: Education[];
}

export default function EducationSection({ education }: EducationSectionProps) {
  return (
    <section className="py-20 md:py-24 bg-muted/30" id="education">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Education</h2>
        
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {education.map((edu, index) => (
            <Card key={index} className="p-6 md:p-8 hover-elevate transition-all duration-300" data-testid={`card-education-${index}`}>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-1" data-testid={`text-degree-${index}`}>{edu.degree}</h3>
                  <p className="text-base text-foreground font-medium mb-2" data-testid={`text-institution-${index}`}>{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.location}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {edu.dateRange}
                </span>
              </div>
              
              <div className="flex items-center gap-2 bg-primary/5 rounded-lg p-3">
                <Award className="w-5 h-5 text-primary" />
                <span className="font-semibold" data-testid={`text-gpa-${index}`}>GPA: {edu.gpa}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
