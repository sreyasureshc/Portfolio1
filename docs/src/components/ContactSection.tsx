import { Mail, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ContactSectionProps {
  email: string;
  linkedinUrl: string;
  githubUrl: string;
}

export default function ContactSection({ email, linkedinUrl, githubUrl }: ContactSectionProps) {
  return (
    <section className="py-20 md:py-32 bg-muted/30" id="contact">
      <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Connect</h2>
        
        <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          I'm always interested in hearing about new opportunities, collaborations, or just having a conversation about data science and AI.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button 
            variant="default" 
            size="lg"
            asChild
            className="rounded-full"
            data-testid="button-email-contact"
          >
            <a href={`mailto:${email}`}>
              <Mail className="w-5 h-5 mr-2" />
              Email Me
            </a>
          </Button>
          
          <Button 
            variant="outline" 
            size="lg"
            asChild
            className="rounded-full"
            data-testid="button-linkedin-contact"
          >
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-5 h-5 mr-2" />
              LinkedIn
            </a>
          </Button>
          
          <Button 
            variant="outline" 
            size="lg"
            asChild
            className="rounded-full"
            data-testid="button-github-contact"
          >
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </a>
          </Button>
        </div>
        
        <div className="mt-20 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Sreya Suresh. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
