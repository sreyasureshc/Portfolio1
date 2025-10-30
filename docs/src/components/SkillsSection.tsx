import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface SkillCategory {
  category: string;
  skills: string[];
}

interface SkillsSectionProps {
  skillCategories: SkillCategory[];
}

export default function SkillsSection({ skillCategories }: SkillsSectionProps) {
  return (
    <section className="py-20 md:py-32" id="skills">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Technical Skills</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="p-6 md:p-8" data-testid={`card-skill-category-${index}`}>
              <h3 className="text-xl font-semibold mb-4" data-testid={`text-category-${index}`}>{category.category}</h3>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge 
                    key={skillIndex}
                    variant="secondary"
                    className="font-mono text-xs rounded-full"
                    data-testid={`badge-skill-${skill.toLowerCase().replace(/\s/g, '-')}`}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
