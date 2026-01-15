import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAnalytics } from '@/hooks/useAnalytics';

export const Hero = () => {
  const { trackCTAClick } = useAnalytics();

  return (
    <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-muted-foreground">
              Launching something new? Start here.
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Build Your Next Big Idea{' '}
            <span className="text-gradient">Faster Than Ever</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            LaunchPad gives you everything you need to go from concept to launch. 
            Focus on what matters while we handle the complexity.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Button 
              size="lg" 
              className="w-full sm:w-auto text-base px-8 py-6"
              asChild
              onClick={() => trackCTAClick('get-started', 'hero')}
            >
              <Link to="/signup">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full sm:w-auto text-base px-8 py-6"
              asChild
              onClick={() => trackCTAClick('login', 'hero')}
            >
              <Link to="/login">
                Log in to your account
              </Link>
            </Button>
          </div>

          {/* Social proof */}
          <div className="mt-12 pt-8 border-t border-border animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <p className="text-sm text-muted-foreground mb-4">
              Trusted by forward-thinking teams
            </p>
            <div className="flex items-center justify-center gap-8 opacity-60">
              <span className="font-heading font-semibold text-muted-foreground">TechCorp</span>
              <span className="font-heading font-semibold text-muted-foreground">InnovateLab</span>
              <span className="font-heading font-semibold text-muted-foreground">StartupX</span>
              <span className="hidden sm:block font-heading font-semibold text-muted-foreground">GrowthCo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
