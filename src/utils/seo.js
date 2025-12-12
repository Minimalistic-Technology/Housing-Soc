// SEO Utilities for managing meta tags and structured data

/**
 * Update page meta tags dynamically
 * @param {Object} seoData - SEO data object
 */
export const updateMetaTags = (seoData) => {
  const {
    title,
    description,
    ogTitle,
    ogDescription,
    ogImage,
    ogUrl,
    twitterCard = 'summary_large_image',
    keywords,
    canonical
  } = seoData;

  // Update title
  if (title) {
    document.title = title;
  }

  // Update or create meta tags
  updateMetaTag('name', 'description', description);
  updateMetaTag('name', 'keywords', keywords);

  // Open Graph tags
  updateMetaTag('property', 'og:title', ogTitle || title);
  updateMetaTag('property', 'og:description', ogDescription || description);
  updateMetaTag('property', 'og:image', ogImage);
  updateMetaTag('property', 'og:url', ogUrl || window.location.href);
  updateMetaTag('property', 'og:type', 'website');

  // Twitter tags
  updateMetaTag('name', 'twitter:card', twitterCard);
  updateMetaTag('name', 'twitter:title', ogTitle || title);
  updateMetaTag('name', 'twitter:description', ogDescription || description);
  updateMetaTag('name', 'twitter:image', ogImage);

  // Canonical URL
  if (canonical) {
    updateCanonicalLink(canonical);
  }
};

/**
 * Update or create a meta tag
 * @param {string} attr - Attribute name ('name' or 'property')
 * @param {string} key - Attribute value
 * @param {string} content - Content value
 */
const updateMetaTag = (attr, key, content) => {
  if (!content) return;

  let element = document.querySelector(`meta[${attr}="${key}"]`);
  
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  
  element.setAttribute('content', content);
};

/**
 * Update canonical link
 * @param {string} url - Canonical URL
 */
const updateCanonicalLink = (url) => {
  let link = document.querySelector('link[rel="canonical"]');
  
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  
  link.setAttribute('href', url);
};

/**
 * Add structured data (JSON-LD) to page
 * @param {Object} data - Structured data object
 */
export const addStructuredData = (data) => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
};

/**
 * Remove structured data from page
 * @param {string} type - Type of structured data to remove
 */
export const removeStructuredData = (type) => {
  const scripts = document.querySelectorAll('script[type="application/ld+json"]');
  scripts.forEach(script => {
    try {
      const data = JSON.parse(script.textContent);
      if (data['@type'] === type) {
        script.remove();
      }
    } catch (e) {
      // Invalid JSON, skip
    }
  });
};

/**
 * Generate Organization structured data
 * @param {Object} orgData - Organization data
 * @returns {Object} Structured data object
 */
export const generateOrganizationSchema = (orgData) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: orgData.name,
    url: orgData.url,
    logo: orgData.logo,
    description: orgData.description,
    contactPoint: {
      '@type': 'ContactPoint',
      email: orgData.email,
      contactType: 'customer support'
    },
    sameAs: orgData.socialLinks || []
  };
};

/**
 * Generate WebSite structured data
 * @param {Object} siteData - Website data
 * @returns {Object} Structured data object
 */
export const generateWebsiteSchema = (siteData) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteData.name,
    url: siteData.url,
    description: siteData.description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteData.url}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };
};

/**
 * Generate BreadcrumbList structured data
 * @param {Array} items - Array of breadcrumb items
 * @returns {Object} Structured data object
 */
export const generateBreadcrumbSchema = (items) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
};

/**
 * Preload critical resources
 * @param {Array} resources - Array of resource objects
 */
export const preloadResources = (resources) => {
  resources.forEach(resource => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = resource.href;
    link.as = resource.as;
    
    if (resource.type) {
      link.type = resource.type;
    }
    
    if (resource.crossorigin) {
      link.crossOrigin = resource.crossorigin;
    }
    
    document.head.appendChild(link);
  });
};

/**
 * Default SEO configuration for landing page
 */
export const defaultSEO = {
  title: 'LaunchPad - Deploy Your SaaS Application with Confidence',
  description: 'Build, deploy, and scale your SaaS application faster than ever. Join thousands of developers who trust LaunchPad for enterprise-grade infrastructure.',
  ogTitle: 'LaunchPad - Deploy Your SaaS Application with Confidence',
  ogDescription: 'Build, deploy, and scale your SaaS application faster than ever with LaunchPad.',
  ogImage: '/og-image.jpg',
  keywords: 'saas, deployment, cloud hosting, web development, infrastructure, devops'
};

export default {
  updateMetaTags,
  addStructuredData,
  removeStructuredData,
  generateOrganizationSchema,
  generateWebsiteSchema,
  generateBreadcrumbSchema,
  preloadResources,
  defaultSEO
};