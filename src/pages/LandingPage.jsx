import React, { useEffect } from 'react';
import { BookOpen, Zap, Shield } from 'lucide-react';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Card from '../components/Card';
import HeroIllustration from '../assets/hero-illustration';
import { tokens } from '../styles/tokens';
import { updateMetaTags, generateOrganizationSchema, generateWebsiteSchema, addStructuredData } from '../utils/seo';
import { useAnalytics } from '../hooks/useAnalytics';


const LandingPage = ({ onNavigate }) => {
  const { trackPageView, trackCTAClick } = useAnalytics();

  useEffect(() => {
    // Update SEO meta tags
    updateMetaTags({
      title: 'LaunchPad - Deploy Your SaaS Application with Confidence',
      description: 'Build, deploy, and scale your SaaS application faster than ever. Join thousands of developers who trust LaunchPad for enterprise-grade infrastructure.',
      ogTitle: 'LaunchPad - Deploy Your SaaS Application with Confidence',
      ogDescription: 'Build, deploy, and scale your SaaS application faster than ever with LaunchPad.',
      ogImage: '/og-image.jpg',
      keywords: 'saas, deployment, cloud hosting, web development, infrastructure, devops'
    });

    // Add structured data
    const orgSchema = generateOrganizationSchema({
      name: 'LaunchPad',
      url: window.location.origin,
      logo: `${window.location.origin}/logo.png`,
      description: 'Build, deploy, and scale your SaaS application faster than ever.',
      email: 'support@launchpad.dev',
      socialLinks: []
    });

    const websiteSchema = generateWebsiteSchema({
      name: 'LaunchPad',
      url: window.location.origin,
      description: 'Deploy your SaaS application with confidence'
    });

    addStructuredData(orgSchema);
    addStructuredData(websiteSchema);

    // Track page view
    trackPageView('/');
  }, [trackPageView]);

  const handleCTAClick = (ctaName, destination) => {
    trackCTAClick(ctaName, destination);
    onNavigate(destination);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar onCTAClick={handleCTAClick} />
      
      <main>
        {/* Hero Section */}
        <HeroSection onCTAClick={handleCTAClick} />
        
        {/* Features Section */}
        <FeaturesSection />
        
        {/* Testimonials Section */}
        <TestimonialsSection />
      </main>
      
      <Footer />
    </div>
  );
};

/**
 * Hero Section Component
 */
const HeroSection = ({ onCTAClick }) => {
  const sectionStyles = {
    position: 'relative',
    overflow: 'hidden',
    padding: `${tokens.spacing.xl} 0`,
    backgroundColor: tokens.colors.background
  };

  const containerStyles = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: `0 ${tokens.spacing.sm}`
  };

  const gridStyles = {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: tokens.spacing.lg,
    alignItems: 'center'
  };

  const textContainerStyles = {
    textAlign: 'center'
  };

  const headlineStyles = {
    fontSize: tokens.typography.fontSize['4xl'],
    fontWeight: tokens.typography.fontWeight.bold,
    fontFamily: tokens.typography.fontFamily.heading,
    color: tokens.colors.darkText,
    marginBottom: tokens.spacing.md,
    lineHeight: tokens.typography.lineHeight.tight
  };

  const subheadlineStyles = {
    fontSize: tokens.typography.fontSize.lg,
    fontFamily: tokens.typography.fontFamily.body,
    color: tokens.colors.mutedText,
    marginBottom: tokens.spacing.lg,
    lineHeight: tokens.typography.lineHeight.relaxed
  };

  const ctaContainerStyles = {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacing.sm,
    justifyContent: 'center'
  };

  return (
    <section 
      id="hero"
      style={sectionStyles} 
      aria-label="Hero section"
    >
      <div style={containerStyles}>
        <div 
          style={gridStyles}
          className="hero-grid"
        >
          {/* Text Content */}
          <div style={textContainerStyles} className="hero-text">
            <h1 style={headlineStyles}>
              Launch Your Product with Confidence
            </h1>
            <p style={subheadlineStyles}>
              Build, deploy, and scale your SaaS application faster than ever. 
              Join thousands of developers who trust LaunchPad.
            </p>
            <div style={ctaContainerStyles} className="hero-cta">
              <Button
                variant="primary"
                onClick={() => onCTAClick('hero_login', '/auth/login')}
                ariaLabel="Get started by logging in"
              >
                Get Started
              </Button>
              <Button
                variant="secondary"
                onClick={() => onCTAClick('hero_signup', '/auth/signup')}
                ariaLabel="Create a new account"
              >
                Create Account
              </Button>
            </div>
          </div>

          {/* Hero Illustration */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <HeroIllustration 
              width={500} 
              height={400}
              className="hero-illustration"
            />
          </div>
        </div>
      </div>

      <style>
        {`
          @media (min-width: 1024px) {
            .hero-grid {
              grid-template-columns: 1fr 1fr !important;
            }
            .hero-text {
              text-align: left !important;
            }
            .hero-cta {
              flex-direction: row !important;
              justify-content: flex-start !important;
            }
          }
          
          @media (min-width: 640px) {
            .hero-cta {
              flex-direction: row !important;
            }
          }
          
          @media (min-width: 768px) {
            h1 {
              font-size: ${tokens.typography.fontSize['5xl']} !important;
            }
          }
          
          @media (min-width: 1024px) {
            h1 {
              font-size: ${tokens.typography.fontSize['6xl']} !important;
            }
          }
        `}
      </style>
    </section>
  );
};

/**
 * Features Section Component
 */
const FeaturesSection = () => {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Deploy your applications in seconds with our optimized infrastructure and global CDN.'
    },
    {
      icon: Shield,
      title: 'Secure by Default',
      description: 'Enterprise-grade security with automatic SSL, DDoS protection, and regular security audits.'
    },
    {
      icon: BookOpen,
      title: 'Developer Friendly',
      description: 'Comprehensive documentation, SDKs for all major languages, and 24/7 developer support.'
    }
  ];

  const sectionStyles = {
    padding: `${tokens.spacing.xxl} 0`,
    backgroundColor: tokens.colors.gray[50]
  };

  const containerStyles = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: `0 ${tokens.spacing.sm}`
  };

  const headerStyles = {
    textAlign: 'center',
    marginBottom: tokens.spacing.xl
  };

  const titleStyles = {
    fontSize: tokens.typography.fontSize['4xl'],
    fontWeight: tokens.typography.fontWeight.bold,
    fontFamily: tokens.typography.fontFamily.heading,
    color: tokens.colors.darkText,
    marginBottom: tokens.spacing.sm
  };

  const subtitleStyles = {
    fontSize: tokens.typography.fontSize.lg,
    fontFamily: tokens.typography.fontFamily.body,
    color: tokens.colors.mutedText
  };

  const gridStyles = {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: tokens.spacing.md
  };

  return (
    <section 
      id="features"
      style={sectionStyles} 
      aria-labelledby="features-heading"
    >
      <div style={containerStyles}>
        <div style={headerStyles}>
          <h2 id="features-heading" style={titleStyles}>
            Why Choose LaunchPad?
          </h2>
          <p style={subtitleStyles}>
            Everything you need to build and scale your product
          </p>
        </div>

        <div style={gridStyles} className="features-grid">
          {features.map((feature, index) => (
            <Card
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>

      <style>
        {`
          @media (min-width: 640px) {
            .features-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          
          @media (min-width: 1024px) {
            .features-grid {
              grid-template-columns: repeat(3, 1fr) !important;
              gap: ${tokens.spacing.lg} !important;
            }
          }
        `}
      </style>
    </section>
  );
};

/**
 * Testimonials Section Component
 */
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CTO, TechStart',
      quote: 'LaunchPad reduced our deployment time from hours to minutes. The developer experience is outstanding.',
      avatar: 'SC'
    },
    {
      name: 'Marcus Johnson',
      role: 'Founder, DevTools Co',
      quote: 'Best decision we made was switching to LaunchPad. The reliability and support are unmatched.',
      avatar: 'MJ'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Lead Developer, CloudSync',
      quote: 'Finally, a platform that just works. No more debugging infrastructure issues at 3 AM.',
      avatar: 'ER'
    }
  ];

  const sectionStyles = {
    padding: `${tokens.spacing.xxl} 0`,
    backgroundColor: tokens.colors.background
  };

  const containerStyles = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: `0 ${tokens.spacing.sm}`
  };

  const headerStyles = {
    textAlign: 'center',
    marginBottom: tokens.spacing.xl
  };

  const titleStyles = {
    fontSize: tokens.typography.fontSize['4xl'],
    fontWeight: tokens.typography.fontWeight.bold,
    fontFamily: tokens.typography.fontFamily.heading,
    color: tokens.colors.darkText,
    marginBottom: tokens.spacing.sm
  };

  const subtitleStyles = {
    fontSize: tokens.typography.fontSize.lg,
    fontFamily: tokens.typography.fontFamily.body,
    color: tokens.colors.mutedText
  };

  const gridStyles = {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: tokens.spacing.md
  };

  return (
    <section 
      id="testimonials"
      style={sectionStyles} 
      aria-labelledby="testimonials-heading"
    >
      <div style={containerStyles}>
        <div style={headerStyles}>
          <h2 id="testimonials-heading" style={titleStyles}>
            Loved by Developers
          </h2>
          <p style={subtitleStyles}>
            See what our customers have to say
          </p>
        </div>

        <div style={gridStyles} className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>

      <style>
        {`
          @media (min-width: 640px) {
            .testimonials-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          
          @media (min-width: 1024px) {
            .testimonials-grid {
              grid-template-columns: repeat(3, 1fr) !important;
              gap: ${tokens.spacing.lg} !important;
            }
          }
        `}
      </style>
    </section>
  );
};

/**
 * Testimonial Card Component
 */
const TestimonialCard = ({ name, role, quote, avatar }) => {
  const cardStyles = {
    backgroundColor: tokens.colors.background,
    padding: tokens.spacing.md,
    borderRadius: tokens.borderRadius.xl,
    boxShadow: tokens.shadows.sm,
    border: `1px solid ${tokens.colors.gray[100]}`,
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
  };

  const headerStyles = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: tokens.spacing.sm
  };

  const avatarStyles = {
    width: '48px',
    height: '48px',
    borderRadius: tokens.borderRadius.full,
    backgroundColor: tokens.colors.primary,
    color: tokens.colors.background,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: tokens.typography.fontWeight.semibold,
    marginRight: tokens.spacing.sm,
    flexShrink: 0
  };

  const nameStyles = {
    fontWeight: tokens.typography.fontWeight.semibold,
    fontFamily: tokens.typography.fontFamily.heading,
    color: tokens.colors.darkText,
    fontSize: tokens.typography.fontSize.base
  };

  const roleStyles = {
    fontSize: tokens.typography.fontSize.sm,
    fontFamily: tokens.typography.fontFamily.body,
    color: tokens.colors.mutedText
  };

  const quoteStyles = {
    fontSize: tokens.typography.fontSize.base,
    fontFamily: tokens.typography.fontFamily.body,
    color: tokens.colors.mutedText,
    fontStyle: 'italic',
    lineHeight: tokens.typography.lineHeight.relaxed,
    flex: 1
  };

  return (
    <div style={cardStyles}>
      <div style={headerStyles}>
        <div style={avatarStyles} aria-hidden="true">
          {avatar}
        </div>
        <div>
          <div style={nameStyles}>{name}</div>
          <div style={roleStyles}>{role}</div>
        </div>
      </div>
      <p style={quoteStyles}>"{quote}"</p>
    </div>
  );
};

export default LandingPage;