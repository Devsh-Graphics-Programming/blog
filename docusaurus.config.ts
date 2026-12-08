import { visualStudioDark, visualStudioLight } from "./src/prism/visualStudio";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

const config: Config = {
  title: "DevSH Graphics Programming",
  favicon: "img/favicon.ico",

  // Set the production url of your site here
  url: "https://blog.devsh.eu",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/blog/',

  // GitHub pages deployment config.
  organizationName: "Devsh-Graphics-Programming",
  projectName: "blog",
  deploymentBranch: "gh-pages",
  trailingSlash: false,

  onBrokenLinks: "warn",
  onBrokenMarkdownLinks: "warn",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },
  stylesheets: [
    {
      href: "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css",
      type: "text/css",
      integrity:
        "sha384-nB0miv6/jRmo5UMMR1wu3Gz6NLsoTkbqJghGIsx//Rlm+ZU03BU6SQNC66uf4l5+",
      crossorigin: "anonymous",
    },
  ],
  plugins: [
    // Lets a post import an HTML fragment as a string:
    //   import example from './examples/example.html?raw';
    // Used by the HLSL / SPIR-V examples (src/components/HlslSpirv).
    function rawImportsPlugin() {
      return {
        name: "raw-imports",
        configureWebpack() {
          return {
            module: {
              rules: [{ resourceQuery: /raw/, type: "asset/source" }],
            },
          };
        },
      };
    },
  ],
  presets: [
    [
      "classic",
      {
        docs: false,
        blog: {
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          // Remove this to remove the "edit this page" links.
          editUrl: "https://github.com/Devsh-Graphics-Programming/blog/edit/master/",
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
          routeBasePath: '/',
          blogSidebarCount: 'ALL',
          // The first page lists every post grouped by year
          // (see src/theme/BlogListPage), so it must not be paginated.
          postsPerPage: 'ALL',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
        sitemap: {
          changefreq: "always",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/devsh-logo.png',
    navbar: {
      title: "DevSH Graphics Programming Blog",
      logo: {
        alt: "DevSH Graphics Programming logo",
        src: "img/devsh-logo.png",
      },
      items: [
        { to: "/authors", label: "Authors", position: "left" },
        { to: "/archive", label: "Archive", position: "left" },
        {
          href: "https://github.com/Devsh-Graphics-Programming/Nabla",
          label: "Nabla",
          position: "right",
        },
        {
          href: "https://github.com/Devsh-Graphics-Programming",
          position: "right",
          className: "navbar-github-link",
          "aria-label": "DevSH Graphics Programming on GitHub",
          title: "DevSH Graphics Programming on GitHub",
        },
        {
          href: "https://www.devsh.eu/",
          label: "devsh.eu",
          position: "right",
          className: "navbar-website-button",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Blog",
          items: [
            { label: "All posts", to: "/" },
            { label: "Authors", to: "/authors" },
            { label: "Archive", to: "/archive" },
          ],
        },
        {
          title: "DevSH Graphics Programming",
          items: [
            { label: "devsh.eu", href: "https://www.devsh.eu/" },
            {
              label: "GitHub",
              href: "https://github.com/Devsh-Graphics-Programming",
            },
            {
              label: "Nabla",
              href: "https://github.com/Devsh-Graphics-Programming/Nabla",
            },
          ],
        },
      ],
    },
    prism: {
      theme: visualStudioLight,
      darkTheme: visualStudioDark,
      additionalLanguages: ["glsl"],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
