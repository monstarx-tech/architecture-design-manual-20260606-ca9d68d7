export interface SiteContent {
  brandName: string;
  tagline: string;
  contactEmail: string;
  location: string;

  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
  };

  signatureProjects: {
    title: string;
    projects: Array<{
      id: string;
      name: string;
      originalUse: string;
      completionYear: number;
      floodDesignLevel: string;
      description: string;
      image: string;
    }>;
  };

  philosophyProcess: {
    title: string;
    pullQuote: string;
    descriptor: string;
    accordionItems: Array<{
      id: string;
      title: string;
      icon: string;
      content: string[];
    }>;
    cta: string;
  };

  visualGallery: {
    title: string;
    images: Array<{
      id: string;
      src: string;
      caption: string;
      type: 'panorama' | 'slider' | 'detail';
    }>;
  };

  contextMapping: {
    title: string;
    backgroundMap: string;
    vignettes: Array<{
      city: string;
      label: string;
      history: string;
      role: string;
      projectType: string;
    }>;
    cta: string;
  };

  credentialsInsight: {
    title: string;
    memberships: Array<{
      name: string;
      abbreviation?: string;
      type: 'membership' | 'coalition' | 'partnership';
    }>;
    awards: Array<{
      year: number;
      citation: string;
      organization: string;
    }>;
    insight: {
      title: string;
      thumbnail: string;
      paragraphs: string[];
      cta: string;
    };
  };

  studioPeople: {
    title: string;
    founders: Array<{
      name: string;
      role: string;
      image: string;
      bio: string;
      stats: {
        siteHours: string;
        charrettes: string;
        years: string;
      };
    }>;
    team: {
      count: string;
      disciplines: string[];
      workshops: string;
    };
    images: Array<{
      src: string;
      caption: string;
    }>;
    cta: string;
  };

  contact: {
    title: string;
    subtitle: string;
    formFields: Array<{
      name: string;
      label: string;
      type: 'text' | 'textarea';
      placeholder: string;
      required: boolean;
    }>;
    primaryCta: string;
    responseTime: string;
    email: string;
    location: string;
    phone: string;
  };
}