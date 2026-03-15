import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './routes.module.css';

interface Route {
  path: string;
  name: string;
  description: string;
  category: string;
  icon: string;
}

function RoutesPage() {
  const { siteConfig } = useDocusaurusContext();

  const routes: Route[] = [
    // Core Pages
    { path: '/', name: 'Home', description: 'Welcome to Physical AI Interactive Textbook', category: 'Core', icon: '🏠' },
    { path: '/docs', name: 'Documentation', description: 'Complete robotics curriculum', category: 'Core', icon: '📚' },
    { path: '/blog', name: 'Blog', description: 'Latest updates and articles', category: 'Core', icon: '📝' },
    
    // Physical AI
    { path: '/docs/physical-ai/introduction', name: 'Physical AI Intro', description: 'Introduction to Physical AI concepts', category: 'Physical AI', icon: '🤖' },
    { path: '/docs/physical-ai/sensors-and-perception', name: 'Sensors & Perception', description: 'Understanding robot sensing', category: 'Physical AI', icon: '👁️' },
    { path: '/docs/physical-ai/actuation-and-control', name: 'Actuation & Control', description: 'Movement and control systems', category: 'Physical AI', icon: '⚙️' },
    { path: '/docs/physical-ai/learning-algorithms', name: 'Learning Algorithms', description: 'AI learning for robots', category: 'Physical AI', icon: '🧠' },
    
    // Chapters 1-10
    { path: '/docs/chapter-1/introduction', name: 'Chapter 1: Intro to Robotics', description: 'History, types, and applications', category: 'Chapters', icon: '1️⃣' },
    { path: '/docs/chapter-2/structural-design', name: 'Chapter 2: Mechanical Design', description: 'Mechanical systems and components', category: 'Chapters', icon: '2️⃣' },
    { path: '/docs/chapter-3/sensors', name: 'Chapter 3: Electronics', description: 'Sensors, microcontrollers, power', category: 'Chapters', icon: '3️⃣' },
    { path: '/docs/chapter-4/programming-languages', name: 'Chapter 4: Programming', description: 'Robot programming fundamentals', category: 'Chapters', icon: '4️⃣' },
    { path: '/docs/chapter-5/sensor-types', name: 'Chapter 5: Sensors', description: 'Sensor types and fusion', category: 'Chapters', icon: '5️⃣' },
    { path: '/docs/chapter-6/motor-types', name: 'Chapter 6: Actuators', description: 'Motors and actuator systems', category: 'Chapters', icon: '6️⃣' },
    { path: '/docs/chapter-7/motion-planning', name: 'Chapter 7: Motion Planning', description: 'Path planning algorithms', category: 'Chapters', icon: '7️⃣' },
    { path: '/docs/chapter-8/machine-learning', name: 'Chapter 8: Machine Learning', description: 'ML and deep learning for robots', category: 'Chapters', icon: '8️⃣' },
    { path: '/docs/chapter-9/robotics-software-architectures', name: 'Chapter 9: Software Architectures', description: 'ROS and software frameworks', category: 'Chapters', icon: '9️⃣' },
    { path: '/docs/chapter-10/conclusion', name: 'Chapter 10: Applications', description: 'Real-world robotics applications', category: 'Chapters', icon: '🔟' },
    
    // Humanoid Robotics
    { path: '/docs/humanoid-robotics/basics', name: 'Humanoid Basics', description: 'Introduction to humanoid robots', category: 'Humanoid', icon: '🚶' },
    { path: '/docs/humanoid-robotics/kinematics', name: 'Kinematics', description: 'Forward and inverse kinematics', category: 'Humanoid', icon: '📐' },
    { path: '/docs/humanoid-robotics/locomotion', name: 'Locomotion', description: 'Walking and movement', category: 'Humanoid', icon: '🦵' },
    { path: '/docs/humanoid-robotics/manipulation', name: 'Manipulation', description: 'Arm and hand manipulation', category: 'Humanoid', icon: '🦾' },
    
    // Future & Ethics
    { path: '/docs/future/challenges', name: 'Future Challenges', description: 'Obstacles and opportunities', category: 'Future', icon: '🔮' },
    { path: '/docs/future/ethics', name: 'Ethics in Robotics', description: 'Ethical considerations', category: 'Future', icon: '⚖️' },
    { path: '/docs/future/opportunities', name: 'Future Opportunities', description: 'Emerging trends', category: 'Future', icon: '🌟' },
    
    // Applications
    { path: '/docs/applications/industrial', name: 'Industrial Robotics', description: 'Manufacturing and automation', category: 'Applications', icon: '🏭' },
    { path: '/docs/applications/healthcare', name: 'Healthcare Robotics', description: 'Medical and assistive robots', category: 'Applications', icon: '🏥' },
    { path: '/docs/applications/education', name: 'Educational Robotics', description: 'Learning and teaching robots', category: 'Applications', icon: '🎓' },
  ];

  const categories = Array.from(new Set(routes.map(r => r.category)));

  return (
    <Layout
      title="All Routes"
      description="Complete navigation guide for Physical AI Textbook"
      wrapperClassName={styles.routesPage}
    >
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={clsx('hero', styles.hero)}>
          <div className="container">
            <div className={styles.heroContent}>
              <span className={styles.heroBadge}>📍 Navigation</span>
              <h1 className={clsx('hero__title', styles.heroTitle)}>
                All Available Routes
              </h1>
              <p className={clsx('hero__subtitle', styles.heroSubtitle)}>
                Explore the complete Physical AI & Robotics curriculum. 
                Navigate through chapters, tutorials, and resources with ease.
              </p>
              <div className={styles.heroStats}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>{routes.length}</span>
                  <span className={styles.statLabel}>Routes</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>{categories.length}</span>
                  <span className={styles.statLabel}>Categories</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>10</span>
                  <span className={styles.statLabel}>Chapters</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Filter */}
        <section className={clsx('section', styles.filterSection)}>
          <div className="container">
            <div className={styles.filterBar}>
              <div className={styles.searchBox}>
                <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input 
                  type="text" 
                  placeholder="Search routes..." 
                  className={styles.searchInput}
                  id="routeSearch"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Routes Grid */}
        <section className={clsx('section', styles.routesSection)}>
          <div className="container">
            {categories.map((category) => (
              <div key={category} className={styles.categoryGroup}>
                <h2 className={styles.categoryTitle}>
                  <span className={styles.categoryIcon}>{category === 'Chapters' ? '📖' : category === 'Physical AI' ? '🤖' : category === 'Humanoid' ? '🚶' : category === 'Applications' ? '💼' : category === 'Future' ? '🔮' : '⭐'}</span>
                  {category}
                </h2>
                <div className={clsx('grid', 'grid--3', styles.routesGrid)}>
                  {routes.filter(r => r.category === category).map((route, index) => (
                    <Link 
                      key={index} 
                      to={route.path}
                      className={clsx('card', styles.routeCard)}
                    >
                      <div className={styles.cardIcon}>{route.icon}</div>
                      <div className={styles.cardContent}>
                        <h3 className={styles.routeName}>{route.name}</h3>
                        <p className={styles.routeDescription}>{route.description}</p>
                        <div className={styles.routePath}>
                          <code>{route.path}</code>
                        </div>
                      </div>
                      <div className={styles.cardArrow}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Navigation */}
        <section className={clsx('section', styles.quickNavSection)}>
          <div className="container">
            <h2 className={styles.sectionTitle}>Quick Navigation</h2>
            <p className={styles.sectionSubtitle}>Jump to the most popular sections</p>
            <div className={clsx('grid', 'grid--4', styles.quickNavGrid)}>
              <Link to="/docs/intro" className={clsx('button', 'button--primary', styles.quickNavCard)}>
                <span className={styles.quickNavIcon}>🚀</span>
                <span className={styles.quickNavText}>Get Started</span>
              </Link>
              <Link to="/docs/chapter-1" className={clsx('button', 'button--secondary', styles.quickNavCard)}>
                <span className={styles.quickNavIcon}>📖</span>
                <span className={styles.quickNavText}>Chapter 1</span>
              </Link>
              <Link to="/docs/physical-ai" className={clsx('button', 'button--secondary', styles.quickNavCard)}>
                <span className={styles.quickNavIcon}>🤖</span>
                <span className={styles.quickNavText}>Physical AI</span>
              </Link>
              <Link to="/blog" className={clsx('button', 'button--secondary', styles.quickNavCard)}>
                <span className={styles.quickNavIcon}>📝</span>
                <span className={styles.quickNavText}>Blog</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

export default RoutesPage;
