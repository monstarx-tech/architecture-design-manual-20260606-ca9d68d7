import { useEffect } from 'react';
import { HeroHarborCover } from './components/sections/hero-harbor-cover';
import { ProjectTideTriptych } from './components/sections/project-tide-triptych';
import { HarborStanceAccordion } from './components/sections/harbor-stance-accordion';
import { HarborProcessGrid } from './components/sections/harbor-process-grid';
import { HarborMapCaseband } from './components/sections/harbor-map-caseband';
import { HarborCredentialsRail } from './components/sections/harbor-credentials-rail';
import { HarborTeamLinear } from './components/sections/harbor-team-linear';
import { HarborBriefInvitation } from './components/sections/harbor-brief-invitation';

function App() {
  useEffect(() => {
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = 'en';
  }, []);

  return (
    <main className="min-h-screen bg-bg">
      <HeroHarborCover />
      <ProjectTideTriptych />
      <HarborStanceAccordion />
      <HarborProcessGrid />
      <HarborMapCaseband />
      <HarborCredentialsRail />
      <HarborTeamLinear />
      <HarborBriefInvitation />
    </main>
  );
}

export default App;
