import { siteContent } from '../../lib/siteContent';

export function HarborMapCaseband() {
  const contextMapping = siteContent.contextMapping ?? { 
    title: '', 
    backgroundMap: '', 
    vignettes: [], 
    cta: '' 
  };

  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="geography" className="section-padding bg-bg relative">
      <div className="container">
        <h2 className="text-display-medium text-text mb-12">
          {contextMapping.title}
        </h2>
        
        {/* Background map visualization */}
        <div className="relative rounded-sm overflow-hidden mb-8 h-96">
          <img
            src={contextMapping.backgroundMap}
            alt="Stylized map of harbor regions"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/50 to-bg"></div>
          
          {/* Decorative pin markers for context */}
          <div className="absolute top-1/4 left-1/5 w-2 h-2 bg-accent rounded-full"></div>
          <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-accent rounded-full"></div>
          <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-accent rounded-full"></div>
          <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-accent rounded-full"></div>
        </div>
        
        {/* Vignettes rail - desktop */}
        <div className="hidden md:block">
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-6 w-max px-2">
              {(contextMapping.vignettes ?? []).map((vignette, index) => (
                <div key={index} className="relative flex-shrink-0 w-80 bg-bg border border-accent/20 rounded-sm p-6 shadow-sm">
                  {/* Connector line */}
                  {index < (contextMapping.vignettes ?? []).length - 1 && (
                    <div className="absolute top-1/2 -right-6 w-6 h-px bg-accent/30"></div>
                  )}
                  
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-3 h-3 bg-accent rounded-full mt-1 flex-shrink-0"></div>
                    <div>
                      <h3 className="font-display text-xl text-text mb-2">
                        {vignette.city}
                      </h3>
                      <div className="text-caption text-accent mb-3">
                        {vignette.label}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-body text-text/80 text-sm">
                    <p><span className="text-accent">History:</span> {vignette.history}</p>
                    <p><span className="text-accent">Our role:</span> {vignette.role}</p>
                    <p><span className="text-accent">Type:</span> {vignette.projectType}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Vignettes stack - mobile */}
        <div className="md:hidden space-y-6">
          {(contextMapping.vignettes ?? []).map((vignette, index) => (
            <div key={index} className="relative bg-bg border border-accent/20 rounded-sm p-6 shadow-sm">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-3 h-3 bg-accent rounded-full mt-1 flex-shrink-0"></div>
                <div>
                  <h3 className="font-display text-xl text-text mb-2">
                    {vignette.city}
                  </h3>
                  <div className="text-caption text-accent mb-3">
                    {vignette.label}
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 text-body text-text/80 text-sm">
                <p><span className="text-accent">History:</span> {vignette.history}</p>
                <p><span className="text-accent">Our role:</span> {vignette.role}</p>
                <p><span className="text-accent">Type:</span> {vignette.projectType}</p>
              </div>
              
              {/* Vertical connector line */}
              {index < (contextMapping.vignettes ?? []).length - 1 && (
                <div className="absolute left-7 bottom-0 top-full w-px bg-accent/30 mt-6"></div>
              )}
            </div>
          ))}
        </div>
        
        {/* Section CTA */}
        <div className="mt-12 text-center">
          <button 
            onClick={handleScrollToContact}
            className="text-accent text-body link-underline accent"
          >
            {contextMapping.cta} →
          </button>
        </div>
      </div>
    </section>
  );
}