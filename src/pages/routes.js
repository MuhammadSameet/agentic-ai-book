import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

function RoutesPage() {
  const {siteConfig} = useDocusaurusContext();

  // Sample routes data similar to agentfactory.panaversity.org style
  const routes = [
    { path: '/', name: 'Home', description: 'Welcome to the Robotics Platform' },
    { path: '/docs', name: 'Documentation', description: 'Comprehensive guides and tutorials' },
    { path: '/docs/intro', name: 'Introduction', description: 'Getting started with robotics' },
    { path: '/docs/chapter-1', name: 'Chapter 1: Fundamentals', description: 'Basic robotics concepts' },
    { path: '/docs/chapter-2', name: 'Chapter 2: Mechanics', description: 'Mechanical systems in robotics' },
    { path: '/docs/chapter-3', name: 'Chapter 3: Electronics', description: 'Electronic components and circuits' },
    { path: '/docs/chapter-4', name: 'Chapter 4: Programming', description: 'Programming robots and AI' },
    { path: '/docs/chapter-5', name: 'Chapter 5: Sensors', description: 'Sensor integration and processing' },
    { path: '/docs/chapter-6', name: 'Chapter 6: Actuators', description: 'Motor control and actuation' },
    { path: '/docs/chapter-7', name: 'Chapter 7: Control Systems', description: 'Feedback and control theory' },
    { path: '/docs/chapter-8', name: 'Chapter 8: Navigation', description: 'Path planning and navigation' },
    { path: '/docs/chapter-9', name: 'Chapter 9: AI Integration', description: 'Artificial intelligence in robotics' },
    { path: '/docs/chapter-10', name: 'Chapter 10: Applications', description: 'Real-world robotics applications' },
    { path: '/blog', name: 'Blog', description: 'Latest updates and articles' },
    { path: '/community', name: 'Community', description: 'Connect with other robotics enthusiasts' },
  ];

  return (
    <Layout title={`Routes`} description="List of all available routes in the Robotics Platform">
      <main>
        <div className={clsx('hero hero--primary', styles.heroBanner)}>
          <div className="container">
            <h1 className="hero__title">Available Routes</h1>
            <p className="hero__subtitle">Browse all available routes in the Robotics Platform</p>
          </div>
        </div>

        <div className="container margin-vert--lg">
          <div className="row">
            <div className="col col--12">
              <p>This page provides an overview of all available routes in the Robotics Platform. Navigate to any section using the links below.</p>

              <div className="margin-vert--lg">
                <h2>All Available Routes</h2>

                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Path</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {routes.map((route, index) => (
                        <tr key={index}>
                          <td><code>{route.path}</code></td>
                          <td><strong>{route.name}</strong></td>
                          <td>{route.description}</td>
                          <td>
                            <Link
                              className="button button--secondary button--sm"
                              to={route.path}
                            >
                              Visit
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="margin-vert--lg">
                <h2>Quick Navigation</h2>
                <div className="row">
                  {routes.slice(0, 6).map((route, index) => (
                    <div className="col col--4 margin-bottom--md" key={index}>
                      <Link className="button button--outline button--primary" to={route.path}>
                        {route.name}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}

export default RoutesPage;