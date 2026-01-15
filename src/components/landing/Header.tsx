import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { useAnalytics } from '@/hooks/useAnalytics';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { trackCTAClick } = useAnalytics();

  const handleLoginClick = (location: string) => {
    trackCTAClick('login', location);
  };

  const handleSignupClick = (location: string) => {
    trackCTAClick('signup', location);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link 
          to="/" 
          className="flex items-center gap-2 font-heading font-bold text-xl text-foreground"
          aria-label="Go to homepage"
        >
          <div className="w-8 h-8 rounded-lg hero-gradient flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">L</span>
          </div>
          <span>LaunchPad</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4">
          <Button 
            variant="ghost" 
            asChild
            onClick={() => handleLoginClick('header')}
          >
            <Link to="/login">Log in</Link>
          </Button>
          <Button 
            asChild
            onClick={() => handleSignupClick('header')}
          >
            <Link to="/signup">Sign up</Link>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] sm:w-[320px]">
            <div className="flex flex-col gap-6 mt-8">
              <SheetClose asChild>
                <Link 
                  to="/login"
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors py-2"
                  onClick={() => handleLoginClick('mobile-menu')}
                >
                  Log in
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Button 
                  asChild 
                  className="w-full"
                  onClick={() => handleSignupClick('mobile-menu')}
                >
                  <Link to="/signup">Sign up</Link>
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};
