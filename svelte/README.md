# Svelte LLM Documentation

This directory contains LLM-optimized documentation from the official Svelte documentation site.

## Overview

Each file in this directory is a plain text version of the corresponding documentation page from https://svelte.dev/docs/svelte/, optimized for consumption by language models. The documentation is automatically fetched using the `/llms.txt` endpoint that Svelte provides for each documentation page.

## Structure

The documentation is organized into the following sections:

- **introduction/** - Getting started guides and basic concepts
- **runes/** - Svelte 5's reactive primitives ($state, $derived, etc.)
- **template-syntax/** - Svelte's template language features
- **styling/** - CSS and styling in Svelte components
- **special-elements/** - Special Svelte elements (<svelte:window>, etc.)
- **runtime/** - Runtime APIs (stores, context, lifecycle)
- **misc/** - Testing, TypeScript, migration guides
- **reference/** - API references for Svelte modules
- **legacy-apis/** - Documentation for legacy/deprecated features

## Usage

These documentation files can be used to:
- Provide context to AI assistants working with Svelte code
- Enable offline access to Svelte documentation
- Version control documentation changes
- Create custom documentation tools

## Updating Documentation

To update the documentation, run:

```bash
bun scripts/fetch-svelte-docs.js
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

- Some documentation pages don't have `/llms.txt` endpoints (mostly template syntax directives)
- The scraper implements rate limiting (1.5 seconds between requests)
- Failed downloads are tracked in the manifest for manual review
- Documentation is for Svelte 5 (current version as of January 2025)