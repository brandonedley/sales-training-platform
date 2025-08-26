# SvelteKit LLM Documentation

This directory contains LLM-optimized documentation from the official SvelteKit documentation site.

## Overview

Each file in this directory is a plain text version of the corresponding documentation page from https://svelte.dev/docs/kit/, optimized for consumption by language models. The documentation is automatically fetched using the `/llms.txt` endpoint that SvelteKit provides for each documentation page.

## Structure

The documentation is organized into the following sections:

- **getting-started/** - Introduction and project setup guides
- **core-concepts/** - Routing, loading data, forms, state management
- **build-and-deploy/** - Building apps and adapter configurations
- **advanced/** - Advanced routing, hooks, errors, service workers
- **best-practices/** - Auth, performance, accessibility, SEO
- **appendix/** - FAQs, integrations, migration guides
- **reference/** - API references for SvelteKit modules and packages

## Usage

These documentation files can be used to:
- Provide context to AI assistants working with SvelteKit code
- Enable offline access to SvelteKit documentation
- Version control documentation changes
- Create custom documentation tools

## Updating Documentation

To update the documentation, run:

```bash
bun scripts/fetch-svelte-docs.js sveltekit
```

This will:
1. Fetch the latest documentation from svelte.dev
2. Update all existing files
3. Add any new documentation pages
4. Generate an updated manifest.json

## Manifest File

The `manifest.json` file contains:
- Timestamp of last update
- List of all documentation files with metadata
- Failed downloads (404s or errors)
- Statistics about the documentation collection

## Notes

- All SvelteKit documentation pages have `/llms.txt` endpoints
- The scraper implements rate limiting (1.5 seconds between requests)
- Documentation is for the current version of SvelteKit as of January 2025