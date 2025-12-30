import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "nopCommerce Docs",
  description: "Official documentation for nopCommerce plugin development and deployment",

  // Base URL for GitHub Pages (change if your repo name is different)
  base: '/nopCommerce-developer-documentation/',

  // Clean URLs without .html extension
  cleanUrls: true,

  // Last updated timestamp
  lastUpdated: true,

  // Head tags
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/nopCommerce-documentation/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#3a8bbb' }],
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:site_name', content: 'nopCommerce Documentation' }],
  ],

  // Markdown configuration
  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    },
    lineNumbers: true
  },

  // Theme configuration
  themeConfig: {
    logo: '/logo.svg',

    // Navigation bar
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Getting Started', link: '/getting-started/' },
      {
        text: 'Plugin',
        link: '/plugin-development/',
        activeMatch: '/plugin-development/'
      },
      {
        text: 'Theme',
        link: '/theme-development/',
        activeMatch: '/theme-development/'
      },
      {
        text: 'Unit Test',
        link: '/unit-test/',
        activeMatch: '/unit-test/'
      },
      {
        text: 'Deployment',
        link: '/deployment/',
        activeMatch: '/deployment/'
      },
      { text: 'Blog', link: '/blog/' },
      {
        text: 'v4.90',
        items: [
          { text: 'v4.90 (Latest)', link: '/' },
          { text: 'v4.70', link: '/versions/v4.70/' },
          { text: 'v4.60', link: '/versions/v4.60/' },
        ]
      }
    ],

    // Sidebar configuration
    sidebar: {
      '/getting-started/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/getting-started/' },
            { text: 'Prerequisites', link: '/getting-started/prerequisites' },
            { text: 'Quick Start', link: '/getting-started/quick-start' },
          ]
        }
      ],
      '/plugin-development/': [
        {
          text: 'Plugin Development',
          items: [
            { text: 'Overview', link: '/plugin-development/' },
            { text: 'Plugin Architecture', link: '/plugin-development/architecture' },
            { text: 'Creating a Plugin', link: '/plugin-development/creating-plugin' },
            { text: 'Plugin Structure', link: '/plugin-development/plugin-structure' },
          ]
        },
        {
          text: 'Core Concepts',
          items: [
            { text: 'Services & DI', link: '/plugin-development/services' },
            { text: 'Database Operations', link: '/plugin-development/database' },
            { text: 'Views', link: '/plugin-development/views' },
            { text: 'Admin UI', link: '/plugin-development/admin-ui' },
            { text: 'Frontend Integration', link: '/plugin-development/frontend' },
          ]
        },
        {
          text: 'Advanced Topics',
          items: [
            { text: 'Event Consumers', link: '/plugin-development/events' },
            { text: 'Scheduled Tasks', link: '/plugin-development/scheduled-tasks' },
            { text: 'Localization', link: '/plugin-development/localization' },
            { text: 'Configuration', link: '/plugin-development/configuration' },
            { text: 'Best Practices', link: '/plugin-development/best-practices' },
          ]
        }
      ],
      '/deployment/': [
        {
          text: 'Deployment Guide',
          items: [
            { text: 'Overview', link: '/deployment/' },
            { text: 'Server Requirements', link: '/deployment/requirements' },
          ]
        },
        {
          text: 'Platforms',
          items: [
            { text: 'IIS Deployment', link: '/deployment/iis' },
            { text: 'Linux Deployment', link: '/deployment/linux' },
            { text: 'Docker', link: '/deployment/docker' },
            { text: 'Azure', link: '/deployment/azure' },
          ]
        },
        {
          text: 'Configuration',
          items: [
            { text: 'Database Setup', link: '/deployment/database-setup' },
            { text: 'SSL/HTTPS', link: '/deployment/ssl' },
            { text: 'Performance', link: '/deployment/performance' },
            { text: 'Troubleshooting', link: '/deployment/troubleshooting' },
          ]
        }
      ],
      '/blog/': [
        {
          text: 'Blog',
          items: [
            { text: 'All Posts', link: '/blog/' },
          ]
        }
      ]
    },

    // Social links
    socialLinks: [
      { icon: 'github', link: 'https://github.com/nopSolutions/nopCommerce' }
    ],

    // Search
    search: {
      provider: 'local',
      options: {
        detailedView: true
      }
    },

    // Edit link
    editLink: {
      pattern: 'https://github.com/your-org/nopCommerce-documentation/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },

    // Footer
    footer: {
      message: 'Released under the nopCommerce Public License.',
      copyright: 'Copyright © 2025 nopCommerce'
    },

    // Outline
    outline: {
      level: [2, 3],
      label: 'On this page'
    },

    // Doc footer navigation
    docFooter: {
      prev: 'Previous',
      next: 'Next'
    },

    // Return to top
    returnToTopLabel: 'Return to top',

    // Last updated
    lastUpdated: {
      text: 'Last updated',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'short'
      }
    }
  }
})
