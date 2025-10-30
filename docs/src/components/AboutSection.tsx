import { Card } from "@/components/ui/card";
import { Briefcase, BookOpen, Award, Code } from "lucide-react";

interface StatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
}

function StatCard({ icon, value, label }: StatCardProps) {
  return (
    <Card className="p-6 text-center hover-elevate transition-all duration-300">
      <div className="flex justify-center mb-3">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
      </div>
      <div className="text-3xl font-bold mb-1" data-testid={`stat-${label.toLowerCase().replace(/\s/g, '-')}`}>{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </Card>
  );
}

interface AboutSectionProps {
  summary: string;
  yearsExperience: string;
  projectsCount: string;
  publicationsCount: string;
  certificationsCount: string;
}

export default function AboutSection({
  summary,
  yearsExperience,
  projectsCount,
  publicationsCount,
  certificationsCount,
}: AboutSectionProps) {
  return (
    <section className="py-20 md:py-32" id="about">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">About Me</h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-base md:text-lg leading-relaxed text-foreground" data-testid="text-summary">
              {summary}
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <StatCard 
              icon={<Briefcase className="w-6 h-6" />}
              value={yearsExperience}
              label="Experience"
            />
            <StatCard 
              icon={<Code className="w-6 h-6" />}
              value={projectsCount}
              label="Projects"
            />
            <StatCard 
              icon={<BookOpen className="w-6 h-6" />}
              value={publicationsCount}
              label="Publications"
            />
            <StatCard 
              icon={<Award className="w-6 h-6" />}
              value={certificationsCount}
              label="Certifications"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
