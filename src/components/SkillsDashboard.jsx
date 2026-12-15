import React, { useState, useEffect } from 'react';
import WordCloud from './WordCloud';
import './SkillsDashboard.css'

export function SkillsDashboard({}) {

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

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-4">
        <span
          className="rounded-circle bg-success d-inline-block"
          style={{ width: '10px', height: '10px' }}
        />
        <h2 className="h4 mb-0 fw-bold">My Skills</h2>
      </div>

      {/* 2-Column Side-by-Side Bootstrap Grid */}
      <div className="row g-3 text-start">
        {/* Card 1: word cloud */}
        <div className="col-12 col-md-6">
          <div className="card h-100 border-0 shadow-sm rounded-4">
            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <div className="small text-uppercase text-muted fw-semibold mb-2">
                  ☁️ Skills Cloud
                </div>
                <WordCloud words={sampleWords} width={600} height={400} />
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: project image */}
        <div className="col-12 col-md-6">
          <div className="card h-100 border-0 shadow-sm rounded-4">
            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <div className="small text-uppercase text-muted fw-semibold mb-2">
                  🚀 Modular Multiplication Ascii Art
                </div>
                  {/*<img src="https://github.com/briantgil/ceyley-tables/blob/8eda0634a86c0e7fc91fd2c35559e90756721aa9/images/mod_mult.png?raw=true" alt="modular multiplication ascii art" className="img-fluid rounded" />*/}
                  <a href="https://github.com/briantgil/ceyley-tables" ><img src="https://github.com/briantgil/ceyley-tables/blob/8eda0634a86c0e7fc91fd2c35559e90756721aa9/images/mod_mult.png?raw=true" alt="modular multiplication ascii art" className="img-fl" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
