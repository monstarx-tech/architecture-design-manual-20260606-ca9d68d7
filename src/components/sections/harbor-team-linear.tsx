import { siteContent } from '../../lib/siteContent';

export function HarborTeamLinear() {
  const studioPeople = siteContent.studioPeople ?? { 
    title: '', 
    founders: [], 
    team: { count: '', disciplines: [], workshops: '' }, 
    images: [], 
    cta: '' 
  };

  return (
    <section id="studio" className="section-padding bg-bg border-t border-accent/20">
      <div className="container">
        <h2 className="text-display-medium text-text mb-12">
          {studioPeople.title}
        </h2>
        
        {/* Lead portrait and bio */}
        {(studioPeople.founders ?? []).map((founder, index) => (
          <div key={index} className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <img
                src={founder.image}
                alt={`${founder.name}, ${founder.role}`}
                className="w-full h-96 lg:h-[500px] object-cover rounded-sm"
              />
            </div>
            <div className="lg:col-span-1 flex flex-col justify-center">
              <h3 className="font-display text-2xl text-text mb-2">{founder.name}</h3>
              <p className="text-caption text-accent mb-6">{founder.role}</p>
              <p className="text-body text-text/80 mb-8">
                {founder.bio}
              </p>
              
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div>
                  <div className="text-caption text-accent">Site hours</div>
                  <div className="font-display text-xl text-text">{founder.stats.siteHours}</div>
                </div>
                <div>
                  <div className="text-caption text-accent">Charrettes</div>
                  <div className="font-display text-xl text-text">{founder.stats.charrettes}</div>
                </div>
                <div>
                  <div className="text-caption text-accent">Experience</div>
                  <div className="font-display text-xl text-text">{founder.stats.years}</div>
                </div>
              </div>
              
              <button className="text-accent text-body link-underline accent">
                {studioPeople.cta} →
              </button>
            </div>
          </div>
        ))}
        
        {/* Team composition and images */}
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="font-display text-xl text-text mb-6">Team</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-body text-text">{studioPeople.team.count}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {(studioPeople.team.disciplines ?? []).map((discipline, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                    <span className="text-body text-text/80">{discipline}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex items-center gap-3 mt-6">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-body text-text/80">{studioPeople.team.workshops}</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {(studioPeople.images ?? []).map((image, index) => (
              <div key={index} className="relative group cursor-pointer">
                <img
                  src={image.src}
                  alt={image.caption}
                  className="w-full h-32 object-cover rounded-sm transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-bg opacity-0 group-hover:opacity-90 transition-opacity flex items-end p-3">
                  <p className="text-caption text-text text-xs">{image.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}