# Banarasi Thath — Website Transfer Package

This package contains the updated static website for the existing Banarasi Thath ChatGPT Site.

## Contents

- `dist/` — deployable static website output, including `index.html`, `about.html`, `robots.txt`, and `sitemap.xml`.
- `.openai/hosting.json` — existing Site hosting manifest and project identifier.
- `data/` — editable reference data for restaurant, menu, gallery, and reviews.

## Updates included

- Homepage brand-story introduction and **Read Our Story** action.
- New Hindi-first `about.html` page containing the supplied story, beginning timeline, brand thought, values, dish showcase, journey, and closing message.
- Homepage navigation entry for **Our Story**.

## Deployment requirements

1. Use the original ChatGPT account/workspace that owns the existing Banarasi Thath Site.
2. Retain the existing `.openai/hosting.json` project ID; do not create a new Site.
3. Publish `dist/` as the static directory with the existing ChatGPT Sites workflow.
4. Review the saved version before deploying it to the live URL.

## Notes

- This is a static Site; there is no application build process or package manager configuration in this package.
- Food photographs are externally hosted from Unsplash; an internet connection is required for them to load.
- Replace external image URLs with approved restaurant-owned assets before public launch if required.
- Do not upload credentials, API keys, or the local `.git` directory.
