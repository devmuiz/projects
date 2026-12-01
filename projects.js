/**
 * ============================================================================
 * PUBLIC PROJECTS SHOWCASE DATA (Push `web/` folder to GitHub Pages)
 * ============================================================================
 * Update optional fields (`privateCodeViewerUrl`, `liveDemoUrl`, `videoUrl`,
 * `screenshot`) anytime — your GitHub repositories stay PRIVATE.
 * ============================================================================
 */
(function (root, factory) {
  var data = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = data;
  }
  root.PROJECTS_DATA = data;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return {
    email: 'muizcrahim@gmail.com',
    github: 'https://github.com/devmuiz',
    githubDisplay: 'github.com/devmuiz',
    hubUrl: 'https://devmuiz.github.io/projects',
    hubDisplayUrl: 'devmuiz.github.io/projects',

    projects: [
      {
        id: 'content-automation',
        name: 'Content Automation Pipeline',
        visibility: 'Private Repo',
        tech: ['Python 3.11', 'SQLite', 'Telegram Bot', 'Multi-LLM'],
        summary:
          'Automates daily Malaysian facts posts from fetching verified data to drafting, fact-checking, Telegram approval, and scheduled publishing.',
        bullets: [
          'Pulls verified facts from OpenDOSM datasets, Arkib Negara HIDS history events, and science/space RSS feeds via a custom ca CLI.',
          'Drafts posts with a multi-LLM writer pool (Gemini / GLM / ILMU) with automatic fallback, live source re-verification, and cron scheduling.'
        ],
        // Paste an unlisted read-only GitFront link (https://gitfront.io) if you want recruiters to browse the code
        privateCodeViewerUrl: '',
        // Paste your deployed demo URL if hosted
        liveDemoUrl: '',
        // Paste an unlisted Loom / YouTube demo video link if recorded
        videoUrl: '',
        // Optional screenshot path, e.g. 'assets/screenshots/content-automation.png'
        screenshot: ''
      },
      {
        id: 'ezyfiliate',
        name: 'Ezyfiliate',
        visibility: 'Private Repo',
        tech: ['PHP 8.3', 'Laravel 13', 'Vue 3', 'Inertia.js', 'Tailwind CSS', 'PostgreSQL', 'Laravel AI SDK'],
        summary:
          'AI copywriting workspace that turns Shopee, TikTok Shop, and Lazada product listings into ready-to-publish affiliate posts.',
        bullets: [
          'Built with Laravel 13, Vue 3, Inertia.js, PostgreSQL, and Laravel AI SDK with Laravel Breeze authentication and queued jobs.',
          'Includes saved products & roundup draft staging, in-place copy editing, tone/hook controls, and a reusable Sample Bank.'
        ],
        privateCodeViewerUrl: '',
        liveDemoUrl: '',
        videoUrl: '',
        screenshot: ''
      },
      {
        id: 'currency-converter',
        name: 'Currency Converter Package (devmuiz/currency-converter)',
        visibility: 'Private Repo · Composer Package',
        tech: ['PHP 8.1+', 'Laravel 13', 'Guzzle', 'BNM Exchange Rate API'],
        summary:
          'Reusable Laravel Composer package for converting currencies using Bank Negara Malaysia (BNM) exchange rates.',
        bullets: [
          'Provides a Laravel Service Provider with auto-discovery, Facade support, publishable configuration, and amount/currency validation.',
          'Uses a swappable API driver architecture so additional exchange-rate providers can be plugged in via config or runtime.'
        ],
        privateCodeViewerUrl: '',
        liveDemoUrl: '',
        videoUrl: '',
        screenshot: ''
      },
      {
        id: 'currency-converter-bot',
        name: 'Currency Converter Telegram Bot',
        visibility: 'Private Repo',
        tech: ['PHP 8.3', 'Laravel 13', 'Redis', 'Telegram Bot API'],
        summary:
          'Telegram bot that converts currencies directly in chat via bot commands using Bank Negara Malaysia (BNM) exchange rates.',
        bullets: [
          'Powered by the devmuiz/currency-converter package with stored rate history and quick command-based conversions.',
          'Includes rate-limited operational API routes and scheduled exchange-rate sync jobs backed by Redis and Laravel queues.'
        ],
        privateCodeViewerUrl: '',
        liveDemoUrl: '',
        videoUrl: '',
        screenshot: ''
      },
      {
        id: 'bookly',
        name: 'Bookly',
        visibility: 'Private Repo',
        tech: ['Laravel 13', 'Vue 3', 'Inertia.js', 'Tailwind CSS', 'shadcn-vue'],
        summary:
          'Online bookstore web app for browsing and ordering books, with an admin dashboard to manage catalog inventory.',
        bullets: [
          'Supports catalog management for books, authors, publishers, categories, and subcategories with seeded sample data.',
          'Includes a customer shopping cart, XML sitemap generation, and Tailwind CSS + shadcn-vue admin pages.'
        ],
        privateCodeViewerUrl: '',
        liveDemoUrl: '',
        videoUrl: '',
        screenshot: ''
      }
    ]
  };
});
