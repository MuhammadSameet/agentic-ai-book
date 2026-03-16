import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/blog',
    component: ComponentCreator('/blog', '268'),
    exact: true
  },
  {
    path: '/blog/ai-agents-in-robotics',
    component: ComponentCreator('/blog/ai-agents-in-robotics', 'e23'),
    exact: true
  },
  {
    path: '/blog/archive',
    component: ComponentCreator('/blog/archive', '182'),
    exact: true
  },
  {
    path: '/blog/authors',
    component: ComponentCreator('/blog/authors', '0b7'),
    exact: true
  },
  {
    path: '/blog/fundamentals-of-robotics-education',
    component: ComponentCreator('/blog/fundamentals-of-robotics-education', 'd44'),
    exact: true
  },
  {
    path: '/blog/human-robot-interaction-techniques',
    component: ComponentCreator('/blog/human-robot-interaction-techniques', 'f49'),
    exact: true
  },
  {
    path: '/blog/introducing-robotics-platform',
    component: ComponentCreator('/blog/introducing-robotics-platform', 'cb2'),
    exact: true
  },
  {
    path: '/blog/robotics-simulation-best-practices',
    component: ComponentCreator('/blog/robotics-simulation-best-practices', 'b49'),
    exact: true
  },
  {
    path: '/blog/tags',
    component: ComponentCreator('/blog/tags', '287'),
    exact: true
  },
  {
    path: '/blog/tags/agents',
    component: ComponentCreator('/blog/tags/agents', 'ff0'),
    exact: true
  },
  {
    path: '/blog/tags/ai',
    component: ComponentCreator('/blog/tags/ai', 'd2e'),
    exact: true
  },
  {
    path: '/blog/tags/artificial-intelligence',
    component: ComponentCreator('/blog/tags/artificial-intelligence', 'e97'),
    exact: true
  },
  {
    path: '/blog/tags/automation',
    component: ComponentCreator('/blog/tags/automation', '226'),
    exact: true
  },
  {
    path: '/blog/tags/best-practices',
    component: ComponentCreator('/blog/tags/best-practices', 'ede'),
    exact: true
  },
  {
    path: '/blog/tags/collaboration',
    component: ComponentCreator('/blog/tags/collaboration', 'a61'),
    exact: true
  },
  {
    path: '/blog/tags/curriculum',
    component: ComponentCreator('/blog/tags/curriculum', '3ce'),
    exact: true
  },
  {
    path: '/blog/tags/deployment',
    component: ComponentCreator('/blog/tags/deployment', 'dd8'),
    exact: true
  },
  {
    path: '/blog/tags/development',
    component: ComponentCreator('/blog/tags/development', '081'),
    exact: true
  },
  {
    path: '/blog/tags/education',
    component: ComponentCreator('/blog/tags/education', '029'),
    exact: true
  },
  {
    path: '/blog/tags/fundamentals',
    component: ComponentCreator('/blog/tags/fundamentals', 'f6a'),
    exact: true
  },
  {
    path: '/blog/tags/human-robot-interaction',
    component: ComponentCreator('/blog/tags/human-robot-interaction', 'f24'),
    exact: true
  },
  {
    path: '/blog/tags/interface-design',
    component: ComponentCreator('/blog/tags/interface-design', '974'),
    exact: true
  },
  {
    path: '/blog/tags/platform',
    component: ComponentCreator('/blog/tags/platform', 'a5c'),
    exact: true
  },
  {
    path: '/blog/tags/robotics',
    component: ComponentCreator('/blog/tags/robotics', '5ba'),
    exact: true
  },
  {
    path: '/blog/tags/simulation',
    component: ComponentCreator('/blog/tags/simulation', '62c'),
    exact: true
  },
  {
    path: '/blog/tags/ui',
    component: ComponentCreator('/blog/tags/ui', '0a0'),
    exact: true
  },
  {
    path: '/blog/tags/ux',
    component: ComponentCreator('/blog/tags/ux', '7d7'),
    exact: true
  },
  {
    path: '/routes',
    component: ComponentCreator('/routes', '1d6'),
    exact: true
  },
  {
    path: '/routes',
    component: ComponentCreator('/routes', 'e1c'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', '45e'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', '48a'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', '2e9'),
            routes: [
              {
                path: '/docs/appendices/mathematical-foundations',
                component: ComponentCreator('/docs/appendices/mathematical-foundations', '188'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/appendices/software-tools',
                component: ComponentCreator('/docs/appendices/software-tools', 'b1b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/appendices/standards',
                component: ComponentCreator('/docs/appendices/standards', 'a6e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/appendices/troubleshooting',
                component: ComponentCreator('/docs/appendices/troubleshooting', 'e74'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/applications/education',
                component: ComponentCreator('/docs/applications/education', '658'),
                exact: true
              },
              {
                path: '/docs/applications/healthcare',
                component: ComponentCreator('/docs/applications/healthcare', '47e'),
                exact: true
              },
              {
                path: '/docs/applications/industrial',
                component: ComponentCreator('/docs/applications/industrial', 'ce4'),
                exact: true
              },
              {
                path: '/docs/chapter-1/applications',
                component: ComponentCreator('/docs/chapter-1/applications', 'baa'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-1/future-trends',
                component: ComponentCreator('/docs/chapter-1/future-trends', '72e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-1/history-of-robotics',
                component: ComponentCreator('/docs/chapter-1/history-of-robotics', '331'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-1/introduction',
                component: ComponentCreator('/docs/chapter-1/introduction', '066'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-1/summary',
                component: ComponentCreator('/docs/chapter-1/summary', '6f7'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-1/types-of-robots',
                component: ComponentCreator('/docs/chapter-1/types-of-robots', 'b10'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-10/conclusion',
                component: ComponentCreator('/docs/chapter-10/conclusion', '3f6'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-10/emerging-applications',
                component: ComponentCreator('/docs/chapter-10/emerging-applications', '5ba'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-10/industrial-applications',
                component: ComponentCreator('/docs/chapter-10/industrial-applications', 'b6a'),
                exact: true
              },
              {
                path: '/docs/chapter-10/project-examples',
                component: ComponentCreator('/docs/chapter-10/project-examples', '88c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-10/research-platforms',
                component: ComponentCreator('/docs/chapter-10/research-platforms', '777'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-10/service-robots',
                component: ComponentCreator('/docs/chapter-10/service-robots', '5fc'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-2/actuators',
                component: ComponentCreator('/docs/chapter-2/actuators', '043'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-2/material-selection',
                component: ComponentCreator('/docs/chapter-2/material-selection', 'cbe'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-2/mechanical-components',
                component: ComponentCreator('/docs/chapter-2/mechanical-components', 'cbe'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-2/structural-design',
                component: ComponentCreator('/docs/chapter-2/structural-design', 'ec2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-2/transmission-systems',
                component: ComponentCreator('/docs/chapter-2/transmission-systems', 'f06'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-3/basic-electronics',
                component: ComponentCreator('/docs/chapter-3/basic-electronics', '0b8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-3/control-circuits',
                component: ComponentCreator('/docs/chapter-3/control-circuits', 'ddf'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-3/microcontrollers',
                component: ComponentCreator('/docs/chapter-3/microcontrollers', 'fec'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-3/power-systems',
                component: ComponentCreator('/docs/chapter-3/power-systems', 'b59'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-3/sensors',
                component: ComponentCreator('/docs/chapter-3/sensors', '3d4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-4/debugging-and-troubleshooting',
                component: ComponentCreator('/docs/chapter-4/debugging-and-troubleshooting', 'aec'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-4/development-environments',
                component: ComponentCreator('/docs/chapter-4/development-environments', 'd5d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-4/programming-languages',
                component: ComponentCreator('/docs/chapter-4/programming-languages', '122'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-4/simulation-frameworks',
                component: ComponentCreator('/docs/chapter-4/simulation-frameworks', 'fd6'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-5/computer-vision-for-robotics',
                component: ComponentCreator('/docs/chapter-5/computer-vision-for-robotics', '5c7'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-5/lidar-and-range-sensing',
                component: ComponentCreator('/docs/chapter-5/lidar-and-range-sensing', '863'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-5/sensor-fusion-and-integration',
                component: ComponentCreator('/docs/chapter-5/sensor-fusion-and-integration', '2b1'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-5/sensor-types',
                component: ComponentCreator('/docs/chapter-5/sensor-types', '747'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-6/actuator-systems',
                component: ComponentCreator('/docs/chapter-6/actuator-systems', 'aea'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-6/control-systems',
                component: ComponentCreator('/docs/chapter-6/control-systems', 'b4a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-6/motor-control-systems',
                component: ComponentCreator('/docs/chapter-6/motor-control-systems', '181'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-6/motor-types',
                component: ComponentCreator('/docs/chapter-6/motor-types', '5e4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-7/motion-planning',
                component: ComponentCreator('/docs/chapter-7/motion-planning', '674'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-7/path-planning',
                component: ComponentCreator('/docs/chapter-7/path-planning', '99a'),
                exact: true
              },
              {
                path: '/docs/chapter-7/path-planning-algorithms',
                component: ComponentCreator('/docs/chapter-7/path-planning-algorithms', '6dd'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-7/trajectory-optimization',
                component: ComponentCreator('/docs/chapter-7/trajectory-optimization', '528'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-8/deep-learning-applications',
                component: ComponentCreator('/docs/chapter-8/deep-learning-applications', 'fee'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-8/machine-learning',
                component: ComponentCreator('/docs/chapter-8/machine-learning', 'dd5'),
                exact: true
              },
              {
                path: '/docs/chapter-8/machine-learning-for-robotics',
                component: ComponentCreator('/docs/chapter-8/machine-learning-for-robotics', '9cf'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-8/neural-networks-in-robotics',
                component: ComponentCreator('/docs/chapter-8/neural-networks-in-robotics', 'f58'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-9/hardware-integration',
                component: ComponentCreator('/docs/chapter-9/hardware-integration', '47d'),
                exact: true
              },
              {
                path: '/docs/chapter-9/human-robot-interaction',
                component: ComponentCreator('/docs/chapter-9/human-robot-interaction', '861'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-9/robotics-security-and-privacy',
                component: ComponentCreator('/docs/chapter-9/robotics-security-and-privacy', '88d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/chapter-9/robotics-software-architectures',
                component: ComponentCreator('/docs/chapter-9/robotics-software-architectures', '7c4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/future/challenges',
                component: ComponentCreator('/docs/future/challenges', '8b3'),
                exact: true
              },
              {
                path: '/docs/future/ethics',
                component: ComponentCreator('/docs/future/ethics', '451'),
                exact: true
              },
              {
                path: '/docs/future/opportunities',
                component: ComponentCreator('/docs/future/opportunities', '7d3'),
                exact: true
              },
              {
                path: '/docs/humanoid-robotics/basics',
                component: ComponentCreator('/docs/humanoid-robotics/basics', 'da4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/humanoid-robotics/kinematics',
                component: ComponentCreator('/docs/humanoid-robotics/kinematics', '3fe'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/humanoid-robotics/locomotion',
                component: ComponentCreator('/docs/humanoid-robotics/locomotion', '406'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/humanoid-robotics/manipulation',
                component: ComponentCreator('/docs/humanoid-robotics/manipulation', 'e6a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/intro',
                component: ComponentCreator('/docs/intro', '61d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/mcp/control-systems',
                component: ComponentCreator('/docs/mcp/control-systems', '982'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/mcp/motion-planning',
                component: ComponentCreator('/docs/mcp/motion-planning', '5d2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/mcp/physical-ai-basics',
                component: ComponentCreator('/docs/mcp/physical-ai-basics', '4eb'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/mcp/rag-chatbot',
                component: ComponentCreator('/docs/mcp/rag-chatbot', '0fd'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/mcp/vector-database',
                component: ComponentCreator('/docs/mcp/vector-database', '613'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/overview',
                component: ComponentCreator('/docs/overview', '3eb'),
                exact: true
              },
              {
                path: '/docs/physical-ai/actuation-and-control',
                component: ComponentCreator('/docs/physical-ai/actuation-and-control', '096'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/physical-ai/introduction',
                component: ComponentCreator('/docs/physical-ai/introduction', '80a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/physical-ai/learning-algorithms',
                component: ComponentCreator('/docs/physical-ai/learning-algorithms', '007'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/physical-ai/sensors-and-perception',
                component: ComponentCreator('/docs/physical-ai/sensors-and-perception', 'a4d'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', '2e1'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
