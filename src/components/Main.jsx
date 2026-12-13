import React from 'react';
import { LightBand, DarkBand } from './PageBands.jsx';
import { NowDashboard } from './NowDashboard.jsx';
import ContactBadge from "./ContactBadge.jsx";
import { SocialIcons } from './SocialIcons.jsx';
import Headshot from './Headshot.jsx'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx';
import WordCloud from './WordCloud';

const sampleWords = [
  { text: 'Python', value: 14, color: '#61dafb' },
  { text: 'JavaScript', value: 12, color: '#f7df1e' },
  { text: 'R', value: 10, color: '#ff6b6b' },
  { text: 'Ruby', value: 9, color: '#4ecdc4' },
  { text: 'C++', value: 11, color: '#a29bfe' },
  { text: 'Bash', value: 7, color: '#fd79a8' },
  { text: '', value: 8, color: '#00b894' },
  { text: 'SQL', value: 6, color: '#0984e3' },
];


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
            <span>Must start somewhere, just get started</span>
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
        <p className="mb-0">My Skills</p>
        <WordCloud words={sampleWords} width={600} height={400} />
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
