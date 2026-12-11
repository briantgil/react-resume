import React from 'react';
import { LightBand, DarkBand } from './PageBands';
import { NowDashboard } from './NowDashboard';
import ContactBadge from "./ContactBadge";
import { SocialIcons } from './SocialIcons';
import Headshot from './Headshot.jsx'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx';

function Body() {

  return (
    <>
      <LightBand>
        {/*<h2>Welcome</h2>
        <p className="mb-0">Hello World!</p>*/}
        <Headshot />
        <SocialIcons />
        <Navbar />
      </LightBand>

      <DarkBand>
        <h2>My Projects</h2>
        {/*<p className="mb-0">GitHub / GitLab</p>*/}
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
        {/*<p className="mb-0">Contact me</p>*/}
        <ContactBadge />
        <Footer />
      </DarkBand>
    </>
  )
}

export default Body
