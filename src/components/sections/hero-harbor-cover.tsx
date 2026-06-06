import { siteContent } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';

export function HeroHarborCover() {
  const hero = siteContent.hero ?? {};
  const brandName = siteContent.brandName ?? 'Harborline Studio';
  
  const handleScrollToNext = () => {
    const nextSection = document.getElementById('signature-projects');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative h-screen overflow-hidden bg-bg">
      {/* Hero image */}
      <div className="absolute inset-0">
        <img
          src={hero.image}
          alt="Waterfront warehouse at dusk"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-bg opacity-20"></div>
      </div>

      {/* Navigation placeholder - will be enhanced in App.tsx */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex justify-between items-center p-6">
        <div className="text-white font-display text-xl tracking-tight">
          {brandName}
        </div>
        <div className="flex items-center gap-8">
          <a href="#signature-projects" className="text-white text-body link-underline">
            Projects
          </a>
          <a href="#philosophy" className="text-white text-body link-underline">
            Approach
          </a>
          <a href="#contact" className="text-white text-body link-underline">
            Contact
          </a>
        </div>
      </nav>

      {/* High water line motif */}
      <div 
        className="high-water-line" 
        data-label="Historic high tide, 1978"
        aria-hidden="true"
      ></div>

      {/* Hero content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16 z-10">
        <div className="max-w-4xl">
          <h1 className="text-display-large text-white mb-4 max-w-3xl">
            {hero.headline ?? 'Architecture at the water\'s edge.'}
          </h1>
          <p className="text-body text-white/90 mb-8 max-w-2xl lg:max-w-3xl">
            {hero.subheadline ?? 'Harborline Studio transforms historic waterfront industrial buildings into resilient cultural and civic spaces.'}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <button className="bg-accent text-bg px-6 py-3 font-body font-medium hover:bg-accent/90 transition-colors">
              {hero.primaryCta ?? 'Share your waterfront brief'}
            </button>
            <button 
              onClick={handleScrollToNext}
              className="text-white text-body link-underline accent"
            >
              {hero.secondaryCta ?? 'Explore our harbor work'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}