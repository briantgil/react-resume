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
  { text: 'C++', value: 11, color: '#a29bfe' },
  { text: 'JavaScript', value: 12, color: '#f7df1e' },
  { text: 'Python', value: 14, color: '#61dafb' },
  { text: 'R', value: 10, color: '#ff6b6b' },
  { text: 'Ruby', value: 9, color: '#4ecdc4' },
  { text: 'SQL', value: 6, color: '#0984e3' },
  { text: 'Windows', value: 14, color: '#61dafb' },
  { text: 'Powershell', value: 11, color: '#00a4ef' },
  { text: 'MacOS', value: 13, color: '#3B82F6' },
  { text: 'Linux', value: 12, color: '#f7df1e' },
  { text: 'Bash', value: 7, color: '#fd79a8' },
  { text: 'Git', value: 8, color: '#00b894' },
  { text: 'GitHub', value: 12, color: '#fcc624' },
  { text: 'GitLab', value: 11, color: '#4eaa25' },
  { text: 'Actions', value: 10, color: '#5391fe' },
  { text: 'CICD', value: 10, color: '#7952b3' },
  { text: 'Artifactory', value: 8, color: '#00599c' },  
  { text: 'Atlassian', value: 9, color: '#2088ff' },
  { text: 'ServiceNow', value: 9, color: '#276dc3' },
  { text: 'SharePoint', value: 8, color: '#00599c' },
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
        {/*<p className="mb-0">My Skills</p>*/}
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
