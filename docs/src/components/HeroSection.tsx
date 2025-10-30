import { Mail, Linkedin, Github, MapPin, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBackground from "@assets/generated_images/Hero_geometric_gradient_background_e2e26cf2.png";

interface HeroSectionProps {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  portfolioUrl?: string;
}

export default function HeroSection({
  name,
  title,
  location,
  email,
  linkedinUrl,
  githubUrl,
  portfolioUrl,
}: HeroSectionProps) {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/95" />
      </div>
      
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-8 py-20">
        <div className="text-center space-y-8">
          <div className="flex items-center justify-center gap-2 text-sm md:text-base text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span data-testid="text-location">{location}</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-primary via-primary to-chart-2 bg-clip-text text-transparent" data-testid="text-name">
              {name}
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl font-semibold text-foreground max-w-3xl mx-auto" data-testid="text-title">
            {title}
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <Button 
              variant="default" 
              size="lg"
              onClick={scrollToProjects}
              className="rounded-full px-8"
              data-testid="button-view-projects"
            >
              View Projects
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={scrollToContact}
              className="rounded-full px-8"
              data-testid="button-contact"
            >
              Contact Me
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-4 pt-8">
            <Button 
              variant="ghost" 
              size="icon"
              asChild
              data-testid="link-email"
            >
              <a href={`mailto:${email}`} aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              asChild
              data-testid="link-linkedin"
            >
              <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              asChild
              data-testid="link-github"
            >
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
            </Button>
          </div>

          <div className="pt-12 animate-bounce">
            <ArrowDown className="w-6 h-6 mx-auto text-muted-foreground" />
          </div>
        </div>
      </div>
    </section>
  );
}
