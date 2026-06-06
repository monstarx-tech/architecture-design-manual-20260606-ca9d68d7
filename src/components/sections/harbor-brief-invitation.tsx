import { useState } from 'react';
import { siteContent } from '../../lib/siteContent';

export function HarborBriefInvitation() {
  const contact = siteContent.contact ?? { 
    title: '', 
    subtitle: '', 
    formFields: [], 
    primaryCta: '', 
    responseTime: '', 
    email: '', 
    location: '', 
    phone: '' 
  };

  const [formData, setFormData] = useState<Record<string, string>>({});

  const handleInputChange = (fieldName: string, value: string) => {
    setFormData({ ...formData, [fieldName]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mailto fallback
    const mailtoLink = `mailto:${contact.email}?subject=Waterfront Brief from ${formData.name || 'Anonymous'}&body=${encodeURIComponent(
      `Name: ${formData.name}\nOrganization: ${formData.organization}\nLocation: ${formData.location}\nBuilding Type: ${formData.buildingType}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="section-padding bg-accent/5 border-t border-accent/20">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Invitation copy */}
          <div>
            <h2 className="text-display-medium text-text mb-6">
              {contact.title}
            </h2>
            <p className="text-body text-text/80 mb-8">
              {contact.subtitle}
            </p>
            
            <div className="space-y-4 mb-8 text-body text-text/80">
              <p>We welcome inquiries from:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Municipal harbor redevelopment authorities</li>
                <li>Mission-driven waterfront developers</li>
                <li>Cultural institutions seeking distinctive spaces</li>
                <li>Community groups advocating for public access</li>
              </ul>
            </div>
            
            <div className="space-y-2 text-body text-text/80">
              <p>{contact.responseTime}</p>
              <p>
                Direct email: <a href={`mailto:${contact.email}`} className="link-underline accent">{contact.email}</a>
              </p>
              <p>
                {contact.location} {contact.phone && `• ${contact.phone}`}
              </p>
            </div>
          </div>
          
          {/* Right: Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              {(contact.formFields ?? []).map((field) => (
                <div key={field.name}>
                  <label htmlFor={field.name} className="block text-caption text-accent mb-2">
                    {field.label} {field.required && <span className="text-secondary">*</span>}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      id={field.name}
                      name={field.name}
                      placeholder={field.placeholder}
                      required={field.required}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      className="w-full min-h-[120px] p-4 bg-bg border border-accent/30 rounded-sm text-body text-text placeholder-text/50 focus:border-accent focus:outline-none"
                      rows={6}
                    />
                  ) : (
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      placeholder={field.placeholder}
                      required={field.required}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      className="w-full p-4 bg-bg border border-accent/30 rounded-sm text-body text-text placeholder-text/50 focus:border-accent focus:outline-none"
                    />
                  )}
                </div>
              ))}
              
              <button
                type="submit"
                className="w-full bg-accent text-bg py-4 font-body font-medium hover:bg-accent/90 transition-colors rounded-sm"
              >
                {contact.primaryCta}
              </button>
              
              <p className="text-caption text-text/60 text-center">
                All submissions are confidential. We never share contact information.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}