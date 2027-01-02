import React, { useState, useEffect } from 'react';

export function NowDashboard({
  githubUsername = 'briantgil',
  gitlabUsername = 'briantgil',
  //gitlabGroup = 'briantgil-group',
  //gitlabGroup = 'briangil',
}) {
  //const encodedGroup = encodeURIComponent(gitlabGroup);
  const [githubData, setGithubData] = useState(null);
  const [gitlabProject, setGitlabProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchActivity() {
      try {
        const [ghRes, glRes] = await Promise.allSettled([
          fetch(
            `https://api.github.com/users/${githubUsername}/repos?sort=pushed&per_page=1`
          ),
          fetch(
            `https://gitlab.com/api/v4/users/${gitlabUsername}/projects?order_by=last_activity_at&per_page=1`
            //`https://gitlab.com/api/v4/groups/${encodedGroup}/projects?visibility=public&include_subgroups=true&order_by=last_activity_at&per_page=1`
            //`https://gitlab.com/api/v4/groups/${gitlabGroup}/projects?visibility=public&include_subgroups=true&order_by=last_activity_at&per_page=1`            
          ),
        ]);

        // Latest pushed GitHub repo
        if (ghRes.status === 'fulfilled' && ghRes.value.ok) {
          const repos = await ghRes.value.json();
          if (repos.length > 0) {
            const repo = repos[0];
            setGithubData({
              name: repo.name,
              description: repo.description || 'No description provided.',
              language: repo.language,
              updatedAt: new Date(repo.pushed_at).toLocaleDateString(),
              url: repo.html_url,
            });
          }
        }

        // Latest active GitLab project
        if (glRes.status === 'fulfilled' && glRes.value.ok) {
          const projects = await glRes.value.json();
          if (projects.length > 0) {
            const project = projects[0];
            setGitlabProject({
              name: project.name,
              description: project.description || 'No description provided.',
              updatedAt: new Date(project.last_activity_at).toLocaleDateString(),
              url: project.web_url,
            });
          }
        }
      } catch (err) {
        console.error('Error fetching repo activity:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchActivity();
  }, [githubUsername, gitlabUsername]);
  //}, [githubUsername, gitlabGroup]);

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-4">
        <span
          className="rounded-circle bg-success d-inline-block"
          style={{ width: '10px', height: '10px' }}
        />
        <h2 className="h4 mb-0 fw-bold">Latest Code Activity</h2>
      </div>

      {/* 2-Column Side-by-Side Bootstrap Grid */}
      <div className="row g-3 text-start">
        {/* Card 1: Latest GitHub Repo */}
        <div className="col-12 col-md-6">
          <div className="card h-100 border-0 shadow-sm rounded-4">
            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <div className="small text-uppercase text-muted fw-semibold mb-2">
                  🐙 Latest GitHub Repo
                </div>
                {loading ? (
                  <p className="small text-muted mb-0">Loading GitHub...</p>
                ) : githubData ? (
                  <>
                    <a
                      href={githubData.url}
                      target="_blank"
                      rel="noreferrer"
                      className="h6 fw-bold text-decoration-none d-block mb-1"
                    >
                      {githubData.name} ↗
                    </a>
                    <p className="small text-muted mb-3">
                      {githubData.description}
                    </p>
                  </>
                ) : (
                  <p className="small text-muted mb-0">
                    No public GitHub repositories found.
                  </p>
                )}
              </div>

              {githubData && (
                <div className="d-flex align-items-center justify-content-between pt-2 border-top">
                  {githubData.language ? (
                    <span className="badge rounded-pill bg-dark-subtle text-dark">
                      {githubData.language}
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                    Updated {githubData.updatedAt}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Card 2: Latest GitLab Project */}
        <div className="col-12 col-md-6">
          <div className="card h-100 border-0 shadow-sm rounded-4">
            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <div className="small text-uppercase text-muted fw-semibold mb-2">
                  🦊 Latest GitLab Project
                </div>
                {loading ? (
                  <p className="small text-muted mb-0">Loading GitLab...</p>
                ) : gitlabProject ? (
                  <>
                    <a
                      href={gitlabProject.url}
                      target="_blank"
                      rel="noreferrer"
                      className="h6 fw-bold text-decoration-none d-block mb-1"
                    >
                      {gitlabProject.name} ↗
                    </a>
                    <p className="small text-muted mb-3">
                      {gitlabProject.description}
                    </p>
                  </>
                ) : (
                  <p className="small text-muted mb-0">
                    No public GitLab projects found.
                  </p>
                )}
              </div>

              {gitlabProject && (
                <div className="d-flex align-items-center justify-content-between pt-2 border-top">
                  <span className="badge rounded-pill bg-warning-subtle text-dark">
                    GitLab
                  </span>
                  <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                    Updated {gitlabProject.updatedAt}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

