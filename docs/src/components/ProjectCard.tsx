import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl: string;
}

export default function ProjectCard({
  title,
  description,
  technologies,
  githubUrl,
  liveUrl,
  imageUrl,
}: ProjectCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300 flex flex-col h-full" data-testid={`card-project-${title.toLowerCase().replace(/\s/g, '-')}`}>
      <div className="aspect-video w-full overflow-hidden bg-muted">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-6 md:p-8 flex-1 flex flex-col">
        <h3 className="text-xl md:text-2xl font-semibold mb-3" data-testid={`text-project-title-${title.toLowerCase().replace(/\s/g, '-')}`}>
          {title}
        </h3>
        
        <p className="text-base leading-relaxed mb-4 flex-1" data-testid={`text-project-description-${title.toLowerCase().replace(/\s/g, '-')}`}>
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {technologies.map((tech, index) => (
            <Badge 
              key={index} 
              variant="secondary" 
              className="font-mono text-xs rounded-full"
              data-testid={`badge-tech-${tech.toLowerCase().replace(/\s/g, '-')}`}
            >
              {tech}
            </Badge>
          ))}
        </div>
        
        <div className="flex gap-3">
          {githubUrl && (
            <Button 
              variant="outline" 
              asChild 
              className="rounded-full flex-1"
              data-testid={`button-github-${title.toLowerCase().replace(/\s/g, '-')}`}
            >
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </a>
            </Button>
          )}
          {liveUrl && (
            <Button 
              variant="default" 
              asChild 
              className="rounded-full flex-1"
              data-testid={`button-live-${title.toLowerCase().replace(/\s/g, '-')}`}
            >
              <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Live Demo
              </a>
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
