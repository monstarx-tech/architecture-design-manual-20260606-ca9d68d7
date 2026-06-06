import { siteContent } from '../../lib/siteContent';
import { useState } from 'react';

export function ProjectTideTriptych() {
  const signatureProjects = siteContent.signatureProjects ?? { title: '', projects: [] };
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const handleProjectClick = (projectId: string) => {
    setActiveProject(activeProject === projectId ? null : projectId);
  };

  return (
    <section id="signature-projects" className="section-padding bg-bg">
      <div className="container">
        <h2 className="text-display-medium text-text mb-12">
          {signatureProjects.title}
        </h2>
        
        {/* Desktop triptych layout */}
        <div className="hidden lg:grid grid-cols-3 gap-8">
          {(signatureProjects.projects ?? []).map((project, index) => (
            <div
              key={project.id}
              className="relative group cursor-pointer"
              onClick={() => handleProjectClick(project.id)}
            >
              <div className={`relative ${index === 1 ? 'mt-8' : index === 2 ? 'mt-16' : ''}`}>
                <div className="aspect-[3/4] overflow-hidden rounded-sm">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-bg opacity-0 group-hover:opacity-10 transition-opacity"></div>
                </div>
                
                {/* Project metadata */}
                <div className="mt-4">
                  <h3 className="font-display text-xl text-text mb-2">
                    {project.name}
                  </h3>
                  <div className="text-caption text-accent mb-3">
                    {project.originalUse} → Completed {project.completionYear}
                  </div>
                  <p className="text-body text-text/80 text-sm mb-3">
                    {project.description}
                  </p>
                  <div className="text-caption text-secondary">
                    Flood level: {project.floodDesignLevel}
                  </div>
                </div>

                {/* Expanded content */}
                {activeProject === project.id && (
                  <div className="absolute inset-x-0 top-full mt-4 p-4 bg-bg border border-accent/20 rounded-sm shadow-lg z-10">
                    <p className="text-body text-text text-sm">
                      Additional project details and documentation available upon request.
                    </p>
                    <button className="mt-3 text-accent text-caption link-underline accent">
                      View full case study →
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile stack layout */}
        <div className="lg:hidden space-y-12">
          {(signatureProjects.projects ?? []).map((project) => (
            <div key={project.id} className="space-y-4">
              <div className="aspect-video overflow-hidden rounded-sm">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-display text-2xl text-text mb-2">
                  {project.name}
                </h3>
                <div className="text-caption text-accent mb-3">
                  {project.originalUse} → Completed {project.completionYear}
                </div>
                <p className="text-body text-text/80 mb-3">
                  {project.description}
                </p>
                <div className="text-caption text-secondary mb-4">
                  Flood level: {project.floodDesignLevel}
                </div>
                <button className="text-accent text-caption link-underline accent">
                  View project details →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Section CTA */}
        <div className="mt-16 text-center">
          <button className="text-accent text-body link-underline accent">
            View full waterfront portfolio →
          </button>
        </div>
      </div>
    </section>
  );
}