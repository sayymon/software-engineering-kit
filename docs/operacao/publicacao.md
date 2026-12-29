# Publishing

## Public scope

Everything tracked by git is public: `content/`, `site/`, `docs/`, `lib/`, `tools/`, `tests/`, `schema/`, `config/`, `.github/`, `LICENSE*`, `REUSE.toml`, `THIRD-PARTY-NOTICES.md` and the READMEs. The repository builds, validates and tests with nothing else.

## The private folder

`private/` is gitignored and exists only on the owner's machine. It mirrors the repository layout and holds the inputs of the one-time migration from the owner's notes:

| Path | Content |
|---|---|
| `private/config/` | Source folder map and the private internal-terms list. |
| `private/tools/migrate/`, `private/tools/linkback/` | Migration and link-back tools, with the redaction rules. |
| `private/migration/` | Manifest, counts, term hits, unresolved links and exclusions. |
| `private/validate/` | Checks that need the private inputs (`manifest`). |
| `private/tests/` | Tests that need the private inputs or the real term list. |
| `private/reports/`, `private/docs/` | Migration reports and field mappings. |

Without `private/` (a fresh clone, CI), `npm run validate`, `npm test`, `npm run build` and `npm run smoke` pass. `npm run migrate` and `npm run linkback` exit with code 2 and the message `private/ folder not found`.

Keeping a backup of `private/` is the owner's choice. Running `git init` inside it is safe, because the outer `.gitignore` hides the folder.

## Terms gate

`npm run validate` runs the `terms` check over the whole tracked tree. It loads:

1. `config/public-terms.txt` (always): personal paths, email addresses, personal knowledge base names and secret shapes.
2. `private/config/internal-terms.txt` (when the file exists): company and culture terms and source folder names.
3. The file named by the environment variable `KIT_EXTRA_TERMS_FILE` (when set).

Pull request CI runs with the public list. When the optional repository secret `INTERNAL_TERMS_LIST` is set, the workflow writes it to a temporary file and sets `KIT_EXTRA_TERMS_FILE`, so the private terms also gate pull requests without being published. The secret is optional: forks and unconfigured repositories pass with the public list.

Not scanned: `.git`, `node_modules`, build output, `private/`, the `.agents` scratch folder, the vendored bundles under `site/public/vendor`, `package-lock.json` and `config/public-terms.txt`.

## Redaction rules

Content cleanup runs through the migration's redaction rules (`private/tools/migrate/redactions.json`, key `rules`). A rule is a regular expression, a replacement and a reason, and applies to every migrated text. `npx tsx private/tools/migrate/apply-rules.ts` applies the same rules to the current `content/` files and is idempotent.

## Licenses

Code is MIT (`LICENSE`). Content and docs are CC BY 4.0 (`LICENSE-CONTENT`). `REUSE.toml` maps folders to licenses. Third-party components are listed in `THIRD-PARTY-NOTICES.md`.

## Release checklist

1. `npm ci`, `npm run validate`, `npm test`, `npm run build` and `npm run smoke` pass on a fresh clone.
2. The terms scan reports 0 hits.
3. The README licensing section matches `REUSE.toml`.
4. GitHub Pages is enabled with source GitHub Actions (see `docs/operacao/github-pages.md`).

## sek-mcp on npm

The release workflow publishes the MCP server package `sek-mcp` (folder `mcp/`) with **npm trusted publishing**: npm trusts the OIDC token of `release.yml`, so there is no npm token in the repository or in the GitHub secrets, and npm adds the provenance on its own (docs.npmjs.com/trusted-publishers, read on 2026-12-09).

**What every release does**
- `verify` builds the content assets of the server (manifest, flows and guide per locale, each with its `.sha256`) and the CycloneDX SBOM of the package, and `release` attaches them to the GitHub release.
- `publish-mcp` runs after `release`, so the assets the package downloads already exist. While `mcp/package.json` has `"private": true` it skips every step. Otherwise it builds the package and publishes it with the version of the tag, using `--tag next` for a pre-release.
- `publish-registry` runs after `publish-mcp` and lists the version in the official MCP registry as `io.github.sayymon/sek-mcp`, from `mcp/server.json`. It signs in with the OIDC token of the workflow, so there is no secret, and the registry checks `mcpName` of the npm package. A pre-release skips it, and nothing waits for it.
- `deploy-pages` waits for `publish-mcp`: the site shows the MCP page and the install lines only when the package can be published (`mcpPublicado()`), and never before the package is on npm.

**One-time setup by the owner.** Nothing is needed on GitHub: no secret, no variable. On npm, trusted publishing is set up in the settings of a package that already exists, so the first version goes out by hand:

1. Have an npmjs.com account with two-factor authentication on.
2. Wait for a release whose GitHub release has the `kit-manifest-*`, `kit-flows-*` and `kit-guide-*` assets (any release after this workflow change), and for the package README (task 18 of the spec).
3. Publish that version by hand, from a clean checkout of its tag:
   ```bash
   git checkout vX.Y.Z && npm ci && npm run build -w mcp
   cd mcp && npm pkg delete private && npm version X.Y.Z --no-git-tag-version
   npm login && npm publish --access public
   git checkout -- package.json
   ```
   Run it in an interactive terminal: with a security key as the second factor there is no one-time code to pass, and npm confirms in the browser only when it can prompt. The first version of a new package goes to the staged publishing queue (the registry shows a public `0.0.0-stage` placeholder) until the owner approves it on npmjs.com, in the package's Staged Packages tab.
4. On npmjs.com, open the package, Settings, Trusted publishing, GitHub Actions, and fill in: organization or user `sayymon`, repository `software-engineering-kit`, workflow filename `release.yml`, environment empty. The fields are case sensitive and npm does not check them on save.
5. Within two days (npm drops a trusted publisher configuration that has not published in that time), merge the pull request that removes `"private": true` from `mcp/package.json` and cut the next release. `publish-mcp` publishes it, and the site starts showing the MCP page.
6. After that first automatic publication works, set Settings, Publishing access to "Require two-factor authentication and disallow tokens". Trusted publishing keeps working.

## Plugin `sek`

The plugin (`plugins/sek/`) pins an exact `sek-mcp` version, so it moves in a second pull request, after the release:

1. Wait for the release workflow and confirm the version on npm: `curl -fsS https://registry.npmjs.org/sek-mcp/X.Y.Z -o /dev/null`.
2. Set `sek-mcp@X.Y.Z` in `plugins/sek/.mcp.json` and in `plugins/sek/README.md`.
3. Raise `version` in `plugins/sek/.claude-plugin/plugin.json`. The plugin has its own version, and people who installed it only get the change when that number goes up.
4. Run `npm run validate`: the `plugin` check fails when the two files disagree or when the version is newer than the kit.
5. Open the pull request as `chore(plugin): sek-mcp X.Y.Z`.

Pointing the plugin at a version before it is on npm would break every install made from `main`, so do not merge steps 2 to 5 into the release pull request.
