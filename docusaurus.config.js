// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from 'prism-react-renderer';
import remarkDefList from 'remark-deflist';
import personJsonLd from './person-jsonld.mjs';



// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Osama Ata',
  tagline: 'Contracts Management Consultant',
  //landingPageTitle: 'Driving Contracts and Claims Success',
  favicon: 'favicons/favicon.ico',

  // Set the production url of your site here
  url: 'https://osamata.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  noIndex: false,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  // organizationName: 'facebook', // Usually your GitHub org/user name.
  // projectName: 'docusaurus', // Usually your repo name.
  markdown: {
    format: 'detect',
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],

  storage: {
    type: 'localStorage',
    namespace: true,
  },


  future: {
    faster: {
      gitEagerVcs: true,
    },
    v4: true,
  },

  onBrokenLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".




  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          remarkPlugins: [
            remarkDefList,
          ],
          sidebarPath: './sidebars.js',
        },
        blog: {
          remarkPlugins: [
            remarkDefList,
          ],
          showReadingTime: true,
          feedOptions: {
            type: 'all',
            copyright: `Copyright © ${new Date().getFullYear()} Osama Ata`,
            createFeedItems: async (params) => {
              const { blogPosts, defaultCreateFeedItems, ...rest } = params;
              return defaultCreateFeedItems({
                // keep only the 10 most recent blog posts in the feed
                blogPosts: blogPosts.filter((item, index) => index < 10),
                ...rest,
              });
            },
          },
          blogTitle: 'Construction Contracts',
          blogDescription: 'A blog where we discuss construction contracts and claims',
          blogSidebarCount: 5,
          blogSidebarTitle: 'All our posts',
          routeBasePath: 'blog',
          postsPerPage: 10,
          blogListComponent: '@theme/BlogListPage',
          blogPostComponent: '@theme/BlogPostPage',
          blogTagsListComponent: '@theme/BlogTagsListPage',
          blogTagsPostsComponent: '@theme/BlogTagsPostsPage',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        pages: {
          path: './src/pages',
          remarkPlugins: [
            remarkDefList,
          ],
          rehypePlugins: [],
          include: ['**/*.{js,jsx,ts,tsx,md,mdx}'],
          exclude: ['**/_*.{js,jsx,ts,tsx,md,mdx}'],
          mdxPageComponent: '@theme/MDXPage',
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          { from: '/about', to: '/services' },
          { from: '/landing', to: '/services' },
          { from: '/docs/explanations/roadmap', to: '/docs/' },
          { from: '/docs/how-to-guides/roadmap', to: '/docs/' },
          { from: '/docs/tutorials/roadmap', to: '/docs/' },
          { from: '/docs/reference/roadmap', to: '/docs/' },
          { from: '/docs/category/explanations', to: '/docs/' },
          { from: '/docs/category/how-to-guides', to: '/docs/' },
          { from: '/docs/category/tutorials', to: '/docs/' },
        ],
      },
    ],
    [
      '@signalwire/docusaurus-plugin-llms-txt',
      {
        siteTitle: 'Osama Ata',
        siteDescription: 'Construction contracts and claims, and open-source AI and openBIM tools for AECO.',
        depth: 2,
        content: {
          enableMarkdownFiles: true,
          relativePaths: true,
          includeDocs: true,
          includeBlog: true,
          includePages: true,
          enableLlmsFullTxt: true,
        },
      },
    ],
    // Suppress benign "critical dependency" warning from vscode-languageserver-types
    // (transitive dep: theme-mermaid → mermaid → langium → vscode-languageserver, uses UMD dynamic require)
    function suppressVSCodeWarning() {
      return {
        name: 'suppress-vscode-languageserver-webpack-warning',
        configureWebpack() {
          return {
            ignoreWarnings: [
              /Critical dependency: require function is used/,
            ],
          };
        },
      };
    },
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'light',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      image: 'img/social-card.png',
      navbar: {
        // title: 'OA',
        // logo: {alt: 'OSAMA ATA Logo', src: 'img/diamond-logo.svg'},
        logo: { alt: 'OSAMA ATA Logo', src: 'img/Home.svg' },

        hideOnScroll: false,

        items: [
          { to: '/projects', label: 'Projects', position: 'left' },
          { to: '/blog', label: 'Blog', position: 'left' },
          { to: '/services', label: 'Services', position: 'left' },
          { to: '/cv', label: 'CV', position: 'left' },
          { type: 'docSidebar', sidebarId: 'tutorialSidebar', position: 'left', label: 'Guides' },
          // {type: 'localeDropdown'},
          // {href: 'https://www.linkedin.com/in/osamata/', label: 'LinkedIn', position: 'right'},
        ],
      },
      footer: {
        //style: 'dark',
        links: [
          {
            title: 'Learn',
            items: [
              { label: 'Guides', to: '/docs/' },
              { label: 'Definitions', to: '/docs/reference/definitions' },
            ],
          },
          {
            title: 'Connect',
            items: [
              { label: 'Jus Connect', href: 'https://jusconnect.com/en/p/osama-ata' },
              { label: 'CIArb Profile', href: 'https://www.ciarb.org/member-directory/profile/?id=f2c4f170-ad4c-ea11-a812-000d3a86ad30' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/osamata' },
              { label: 'GitHub', href: 'https://github.com/osama-ata' },
              { label: 'Awesome AECO', href: 'https://awesome-aeco.org' },
            ],
          },
          {
            title: 'Services',
            items: [
              { label: 'Contracts & Claims Support', to: '/services' },
            ],
          },
          {
            title: 'More',
            items: [
              { label: 'Blog', to: '/blog' },
              { label: 'Authors', to: '/blog/authors' },
              { label: 'Projects', to: '/projects' },
              { label: 'CV', to: '/cv' },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Osama Ata.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },

      metadata: [
        { name: 'keywords', content: 'Osama Ata, Contracts, Claims, Legal, Construction, FIDIC, Saudi Arabia' },
        { property: "og:type", content: "profile" },
        { property: "profile:first_name", content: "Osama" },
        { property: "profile:last_name", content: "Ata" },
        { property: "profile:username", content: "osamata" },
        { property: "profile:gender", content: "male" },
      ],

      mermaid: {
        // theme: {light: 'base', dark: 'dark'},
        options: {
          //maxTextSize: 200,
        },
      },

      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },

      blog: {
        sidebar: {
          groupByYear: false,
        },
      },

    }),

  headTags: [
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify(personJsonLd),
    },
  ],


}

export default config;
