import React from 'react';
import { LightBand, DarkBand } from './PageBands';
import { NowDashboard } from './NowDashboard';
import ContactBadge from "./ContactBadge";
import { SocialIcons } from './SocialIcons';

function Body() {

  return (
    <>
      <hr />

      <LightBand>
        <h2>Welcome</h2>
        <p className="mb-0">Hello World!</p>
        <SocialIcons />
      </LightBand>

      <DarkBand>
        <h2>My Projects</h2>
        <p className="mb-0">GitHub / GitLab</p>
        <NowDashboard
          githubUsername="briantgil"
          gitlabUsername="briangil"
        />
      </DarkBand>

      <LightBand>
        <h2>Skills & Tools</h2>
        <p className="mb-0">My Skills</p>
      </LightBand>

      <DarkBand>
        <h2>Contact</h2>
        <p className="mb-0">Contact me</p>
        <ContactBadge />
      </DarkBand>

      <hr />

    </>
  )
}

export default Body
