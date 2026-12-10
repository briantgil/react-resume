import React from 'react';
import { LightBand, DarkBand } from './PageBands';
import { NowDashboard } from './NowDashboard';
import ContactBadge from "./ContactBadge"

function Body() {

  return (
    <>
      <hr />

      <LightBand>
        <h2>Welcome</h2>
        <p className="mb-0">First light gray section.</p>
        <p>Hello World!</p>
      </LightBand>

      <DarkBand>
        <h2>My Projects</h2>
        <p className="mb-0">Second darker gray section.</p>
        <NowDashboard
          githubUsername="briantgil"
          gitlabUsername="briangil"
        />
      </DarkBand>

      <LightBand>
        <h2>Skills & Tools</h2>
        <p className="mb-0">Third light gray section.</p>
      </LightBand>

      <DarkBand>
        <h2>Contact</h2>
        <p className="mb-0">Fourth darker gray section.</p>
        <ContactBadge />
      </DarkBand>

      <hr />

    </>
  )
}

export default Body
