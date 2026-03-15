// @ts-check
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Physical AI - Interactive Textbook',
  tagline: 'Master Physical AI and Humanoid Robotics',
  favicon: 'img/favicon.ico',

  url: 'https://hackahton-book.vercel.app',
  baseUrl: '/',

  organizationName: 'panaversity',
  projectName: 'robotics-textbook',
  trailingSlash: false,

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/panaversity/robotics-textbook/tree/main/',
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/panaversity/robotics-textbook/tree/main/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'Physical AI',
        logo: {
          alt: 'Physical AI Logo',
          src: 'img/logo.svg',
          href: '/',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Tutorial',
          },
          { to: '/blog', label: 'Blog', position: 'left' },
          {
            href: 'https://github.com/panaversity/robotics-textbook',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'Docs',
            items: [
              { label: 'Tutorial', to: '/docs/intro' },
              { label: 'Getting Started', to: '/docs/intro' },
              { label: 'Installation', to: '/docs/intro' },
            ],
          },
          {
            title: 'Community',
            items: [
              { label: 'Stack Overflow', href: 'https://stackoverflow.com/questions/tagged/physical-ai' },
              { label: 'Discord', href: 'https://discord.gg/panaversity' },
              { label: 'X (Twitter)', href: 'https://twitter.com/panaversity' },
            ],
          },
          {
            title: 'More',
            items: [
              { label: 'GitHub', href: 'https://github.com/panaversity/robotics-textbook' },
              { label: 'Blog', to: '/blog' },
            ],
          },
          {
            title: 'Contact',
            items: [
              { label: 'Email', href: 'mailto:info@panaversity.com' },
              { label: 'LinkedIn', href: 'https://linkedin.com/company/panaversity' },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Physical AI Textbook. Built with Docusaurus.`,
      },
    }),
};

module.exports = config;
