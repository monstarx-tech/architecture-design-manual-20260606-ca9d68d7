import { siteContent } from '../../lib/siteContent';

export function HarborCredentialsRail() {
  const credentialsInsight = siteContent.credentialsInsight ?? { 
    title: '', 
    memberships: [], 
    awards: [], 
    insight: { title: '', thumbnail: '', paragraphs: [], cta: '' }
  };

  return (
    <section id="credentials" className="section-padding bg-bg border-t border-accent/20">
      <div className="container">
        <h2 className="text-display-medium text-text mb-12">
          {credentialsInsight.title}
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Credentials rail */}
          <div>
            <h3 className="font-display text-xl text-text mb-6">Affiliations</h3>
            
            {/* Memberships */}
            <div className="mb-8">
              <h4 className="text-caption text-accent mb-4">Memberships & Partnerships</h4>
              <div className="space-y-3">
                {(credentialsInsight.memberships ?? []).map((membership, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <div className="flex items-center gap-2">
                      {membership.abbreviation && (
                        <span className="text-accent text-caption">{membership.abbreviation}</span>
                      )}
                      <span className="text-body text-text">{membership.name}</span>
                      <span className="text-caption text-text/60">({membership.type})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Awards */}
            <div>
              <h4 className="text-caption text-accent mb-4">Awards</h4>
              <div className="space-y-3">
                {(credentialsInsight.awards ?? []).map((award, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                    <div>
                      <div className="text-caption text-secondary">
                        {award.year}
                      </div>
                      <div className="text-body text-text">{award.citation}</div>
                      <div className="text-caption text-text/60">{award.organization}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Right: Insight mini-article */}
          <div className="bg-bg border border-accent/20 rounded-sm p-8">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="lg:w-1/3">
                <img
                  src={credentialsInsight.insight.thumbnail}
                  alt={credentialsInsight.insight.title}
                  className="w-full aspect-square object-cover rounded-sm"
                />
              </div>
              <div className="lg:w-2/3">
                <h3 className="font-display text-2xl text-text mb-4">
                  {credentialsInsight.insight.title}
                </h3>
                
                <div className="space-y-4 mb-6">
                  {(credentialsInsight.insight.paragraphs ?? []).map((paragraph, index) => (
                    <p key={index} className="text-body text-text/80">
                      {paragraph}
                    </p>
                  ))}
                </div>
                
                <button className="text-accent text-body link-underline accent">
                  {credentialsInsight.insight.cta} →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}