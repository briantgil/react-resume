import React from 'react';
import { LightBand, DarkBand } from './PageBands.jsx';
import { NowDashboard } from './NowDashboard.jsx';
import ContactBadge from "./ContactBadge.jsx";
import { SocialIcons } from './SocialIcons.jsx';
import Headshot from './Headshot.jsx'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx';
import { SkillsDashboard } from './SkillsDashboard.jsx';

function Main() {

  return (
    <>

      <LightBand>
        <div className="row align-items-center g-4">
          {/* Left: Headshot */}
          <div className="col-12 col-md-auto text-center text-md-start">
            <Headshot />
          </div>

          {/* Right: SocialIcons + Navbar sitting right beside Headshot */}
          <div className="col-12 col-md-auto d-flex flex-column align-items-center align-items-md-start gap-3">
            <h1>Brian T. Gil</h1>
            <span>We all have to start somewhere, just get started</span>
            <SocialIcons />
            <Navbar />
          </div>
        </div>
      </LightBand>

      <DarkBand>
        <h2>My Projects</h2>
        {/*<p className="mb-0">GitHub / GitLab</p>*/}
        <NowDashboard
          githubUsername="briantgil"
          gitlabGroup="briangil"
        />
      </DarkBand>

      <LightBand>
        <h2>Skills & Tools</h2>
        {/*<p className="mb-0">My Skills</p>*/}
        <SkillsDashboard />
      </LightBand>

      <DarkBand>
        <h2>Contact</h2>
        {/*<p className="mb-0">Contact me</p>*/}
        <ContactBadge />
        <Footer />
      </DarkBand>
    </>
  )
}

export default Main
