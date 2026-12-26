# GitHub Pages

The site is published from releases only. A merge to `main` does not publish. Pushing a SemVer tag (`vX.Y.Z`) runs the release workflow, which verifies, builds, creates the GitHub Release and deploys Pages from the built artifact.

## Enable Pages

1. Open the repository on GitHub, Settings, Pages.
2. Set Source to "GitHub Actions".
3. Settings, Environments, `github-pages`: restrict deployment branches and tags to the tag pattern `v*`.

4. Settings, Secrets and variables, Actions, Variables: set `SITE_BASE` (the path of the site, `/` on a custom domain) and `SITE_URL` (the full address). `pr.yml` and `release.yml` read both, and a release without them stops at its first step.

The site lives at the address in `SITE_URL`. A rename of the repository or a custom domain changes only these two variables. A local build without `SITE_URL` uses `http://localhost:4321`.

## Search engines

The build writes `sitemap.xml` with the canonical pages, using `SITE_URL` and `SITE_BASE`. After a release:

1. In [Google Search Console](https://search.google.com/search-console), add a "URL prefix" property with the site address, including the path.
2. Verify it, then submit `sitemap.xml` under Sitemaps.

The ownership proof is the file `site/public/google7a892f671be2d858.html`. Keep it: Google checks it again from time to time, and removing it drops the verification.

Under `user.github.io/project/`, search engines ignore a `robots.txt` of the project, because they only read the one at the root of the host.

## Trade-off

The site can lag behind `main` until the owner cuts a tag. In exchange, only a tag created by the owner changes what is published.
