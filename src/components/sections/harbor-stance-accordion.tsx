import { useState } from 'react';
import { siteContent } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';

export function HarborStanceAccordion() {
  const philosophyProcess = siteContent.philosophyProcess ?? { 
    title: '', 
    pullQuote: '', 
    descriptor: '', 
    accordionItems: [], 
    cta: '' 
  };
  
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <section id="philosophy" className="section-padding bg-bg">
      <div className="container">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left column */}
          <div className="lg:col-span-1">
            <h2 className="text-caption text-accent mb-4">
              {philosophyProcess.title}
            </h2>
            <blockquote className="font-display text-2xl lg:text-3xl text-text mb-6 italic">
              "{philosophyProcess.pullQuote}"
            </blockquote>
            <p className="text-body text-text/80">
              {philosophyProcess.descriptor}
            </p>
          </div>

          {/* Right column - Accordion */}
          <div className="lg:col-span-2 space-y-4">
            {(philosophyProcess.accordionItems ?? []).map((item) => (
              <div key={item.id} className="border-b border-accent/20">
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full py-6 flex justify-between items-center group"
                >
                  <div className="flex items-center gap-4">
                    {/* Icon placeholder - using simple SVGs */}
                    <div className="w-6 h-6 text-accent">
                      {item.icon === 'LayeredBuilding' && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M3 21h18M5 21V7l7-3 7 3v14M9 21V11h6v10" />
                        </svg>
                      )}
                      {item.icon === 'FloodLines' && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M3 12h18M3 16h18M3 8h18M7 4l3 3 3-3" />
                        </svg>
                      )}
                      {item.icon === 'Crowd' && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <circle cx="9" cy="8" r="2" /><circle cx="15" cy="8" r="2" /><path d="M4 20c2-3 4-4 6-4s4 1 6 4" />
                        </svg>
                      )}
                    </div>
                    <span className="font-display text-xl text-text">
                      {item.title}
                    </span>
                  </div>
                  <span className={`text-accent transform transition-transform ${
                    openAccordion === item.id ? 'rotate-180' : ''
                  }`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </button>
                
                {openAccordion === item.id && (
                  <div className="pb-6 space-y-4 animate-fade-in">
                    {(item.content ?? []).map((paragraph, index) => (
                      <p key={index} className="text-body text-text/80">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Inline CTA */}
        <div className="mt-12 pt-8 border-t border-accent/20 text-center">
          <button className="text-accent text-body link-underline accent">
            {philosophyProcess.cta} →
          </button>
        </div>
      </div>
    </section>
  );
}