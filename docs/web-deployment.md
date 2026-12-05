# Web deployment

shawared.com is the Expo app's web export, every page rendered ahead of time in both languages, served by the `shawared-web` Worker's static assets (`apps/app/wrangler.jsonc`). Recordings come from `audio.shawared.com`, the `shawared-audio` R2 bucket. [ieasybooks/infrastructure](https://github.com/ieasybooks/infrastructure) owns the zone, the bucket and the Worker's custom domain ("Shawared hosting" in its README); this repository owns the Worker's code and assets.

## Builds

| Command | For | Audio |
| --- | --- | --- |
| `bun run web:build`, then `bun run web:serve` | Looking at the site on the tailnet, through Caddy on port 8090 | The recordings in `media/audio`, copied into the export |
| `bun run web:build:smoke`, then `bun run test:smoke` | CI builds Expo's production server bundle and serves the three sampled pages on demand | One public recording on `audio.shawared.com` |
| `bun run web:build:test`, then `bun run test:release` | The browser and hosting tests, against the export as Cloudflare serves it (`wrangler dev` on 8787) | Silent stand-ins of each recording's length (`scripts/test-audio.ts`), on 127.0.0.1:8788, which answers Range requests as `audio.shawared.com` does and `wrangler dev` doesn't |
| `bun run deploy:check` | Build the full release and run Wrangler's deployment dry run | The pages play recordings from `audio.shawared.com` |

The exports (`export:web` and `export:web:clean` in `apps/app`) render the pages in two steps. Expo builds the app's server build into `apps/app/dist-server`: the browser's files, the page renderer (`_expo/server/render.js`) and each route's loader, built once. `app.config.ts` asks for it (web.output `"server"`) when `SHAWARED_WEB_EXPORT=1`; the dev server keeps app.json's `"static"`. Then `scripts/prerender.ts` runs the renderer for every page, six at a time, with the calls, options and loader data Expo's static export uses, writes each page and its loader's data among the browser's files, and moves them to `apps/app/dist`. A build renders once: its browser's files become the site, so running `prerender.ts` on it again stops before writing anything, and the site stays as it is. Expo's own static export starts every page at once and bundles and runs a route's loader again for each page, about 20 MB a page ([expo/expo#54288](https://github.com/expo/expo/issues/54288)): from 381 poems it ran out of the 4 GB a Node heap has on GitHub's runners. The two steps take about 1.5 minutes and 2.5 GB at 435 poems, and the pages hold about 55 MB of live heap however many there are. The pages are the static export's, without the copies it adds under group names (`(tabs)/poets.html`) and the pages it renders for a dynamic route's own name (`poems/[id].html`), which no address reaches.

The test and release builds export with an empty Metro cache (`export:web:clean`). Metro's transform cache is shared by every checkout on a machine and keeps the absolute paths of the files with loaders (Expo 58), so a cache filled by another checkout leaves the pages without their data and the export fails ("Failed to load loader data").

Expo names the files of packages under `node_modules/.bun` by their folders, with `@` and `+` (`@expo-google-fonts+amiri@0.4.1`), and Cloudflare answers such an address with a 307 to its percent-encoded form: a round trip before each font, and text waits for its font. So the web exports (`export:web` and `export:web:clean`, which set `SHAWARED_WEB_EXPORT=1`) give each asset's folder those characters as `_`, through a Metro asset plugin (`apps/app/plugins/plain-asset-paths.js`, in `apps/app/metro.config.js`). Metro writes the plain addresses into the scripts before their names take their content's hash, so a script whose addresses change gets a new name. The apps' native builds keep Expo's paths.

`scripts/web-release.ts` finishes the test and release exports, and fails if any step changed a file whose name carries its hash, as new bytes under a name cached for a year would never reach a browser that has the old ones:

- Asset addresses. It fails if a page, script or style sheet still names an asset by an address Cloudflare would redirect, such as an export made without `SHAWARED_WEB_EXPORT=1`.
- The catalog's pages. Every published poem, poet and reciter has its page and its loader's data in both languages, and the data is that one's, in that language. The sitemap lists the pages the export holds, so a page the export left out would be missing from the sitemap too, and nothing else would fail.
- Font preloads. Expo preloads every face the app loads, on every page. A page keeps the preloads of the faces its markup draws with, inline or through a class it uses; the others (English on an Arabic page) load when the app asks for them, out of the way of those it needs and of the scripts.
- `404.html`, the not-found page, which Cloudflare serves with a 404 for any unknown address.
- `en.html`, the English home page, moved from `en/index.html`. Cloudflare serves `/x` from `x.html` but redirects it to `/x/` when the page is `x/index.html`, and the sitemap and the pages' canonical links name `/en`.
- `_headers`. Files whose names carry their content's hash (`_expo/static`, `assets`) are cached for a year as immutable, each by its own rule: a rule with `*` would also mark the 404 page served for a missing one immutable. It fails the build if a file there has no hash, or if the rules pass Cloudflare's 100. Loaders (`_expo/loaders`) are served as JSON, and so is Apple's app-links file, `/.well-known/apple-app-site-association`, which has no extension. Everything else (pages, loaders, `content/`, the sitemap, the link previews) keeps Cloudflare's `public, max-age=0, must-revalidate`, so a deploy shows at once.
- For the release build, a check that the export holds no audio and that every page's `og:audio` points at `audio.shawared.com`.

`tests/hosting.spec.ts` checks each kind of file's status, type and caching, including names with `+`, `[id]` and `@`, a missing hashed file and an unknown page, and that every address in the sitemap and every file a page loads, its fonts included, answers without a redirect.

## Link previews

A link to any page shows a large picture in chats and social apps: the card in the page's language, `apps/app/public/og-card-ar.png` or `og-card-en.png`, at 1200x630. `server/pages.ts` names it on every page (`og:image` with its size, type and alt text, and `twitter:card` `summary_large_image`), and a poem's page keeps its recording (`og:audio`) beside it. `lib/card.ts` holds the card's size, addresses and alt texts.

`scripts/og-card.ts` draws both cards in Chrome with the app's fonts. Shawared's cover tile sits in the caesura of the bayt the name comes from, al-Mutanabbi's «أنام ملء جفوني عن شواردها», read from its poem (`wa-harra-qalbah`, bayt 17) and set to one measure with kashida as the app sets it; شواردها is in saffron. The English card has "SHAWARED" under the wordmark and the bayt's translation under the tile. Chat apps that crop a preview to a square keep the tile. Run it after changing the tile, the palette or the bayt, and commit the two PNGs: `scripts/og-card.test.ts` checks their size and that they're opaque, and `tests/previews.spec.ts` that pages name them and the site serves them.

## App links

Links to shawared.com open the apps at the same page, as iOS universal links and Android's verified App Links. Expo Router routes an incoming `https://shawared.com/…` link by its path, and the apps have the same routes as the site, so a poem's link opens that poem, and with `?b=` that bayt.

- `apps/app/public/.well-known/apple-app-site-association` and `assetlinks.json`, which the export copies as they are. `scripts/web-release.ts` serves Apple's, which has no extension, as JSON. Apple and Google fetch both from the apex without following redirects; `tests/hosting.spec.ts` and `check-live.ts` check that they answer that way.
- `app.json` gives iOS the associated domain `applinks:shawared.com` and Android a verified filter (`autoVerify`) for the same paths.
- The paths are the pages the apps have: home, the poets, reciters, themes and library tabs, the meter and rhyme indexes, and individual poems, poets, reciters, themes, meters and rhymes, and `/app` (whose route in the apps goes home), each with its `/en` twin. About, privacy, terms and support stay on the web, as the stores link them, and so do playlists, which live on the device that made them. `scripts/app-links.test.ts` keeps both files' paths in step with the routes: a new route fails it until it's claimed or listed as web-only.
- `assetlinks.json` names two keys: Google Play's app signing key (`2E:18:0E…`, in Play Console under App integrity, or the Play API's `generatedApks`), which signs what Play installs, and the upload key (`9D:E6:FD…`), which signs the APK AppGallery serves.
- The App ID `com.shawared.app` has the Associated Domains capability, turned on on 21 November 2026 through the App Store Connect API. Turning it on invalidated the App Store provisioning profile, which was made again with the same name and certificate.

Apple's CDN fetches the file again within a day or so of a change: `curl https://app-site-association.cdn-apple.com/a/v1/shawared.com` shows what devices get. Google's view is at `https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://shawared.com&relation=delegate_permission/common.handle_all_urls`. Links open the apps from other apps, such as Messages, WhatsApp or a search result, not from a page of the site or an address typed into the browser, and only in an app version with the links (0.4.0 on).

## Audio

Each recording is uploaded once, under a key with its content's hash, which never takes other bytes, so `audio.shawared.com` caches it as immutable. A new recording gets a new key. `scripts/recordings.ts` names a recording two ways:

- its source, `media/audio/<poem>/<recitation>.m4a`, on the Mac with the recordings;
- its key, the recitation's `audio` field: `<poem>/<recitation>.m4a` until it's uploaded, then `<poem>/<recitation>.<hash>.m4a`, with the first 12 hex digits of the source's SHA-256.

To publish recordings, upload them where they are, with the bucket's upload keys from the vault, then commit the recitation files the upload changed. From an ieasybooks/infrastructure checkout:

```sh
mise run vault:run SHAWARED_AUDIO_ACCESS_KEY_ID SHAWARED_AUDIO_SECRET_ACCESS_KEY -- \
  bun run --cwd ../shawared audio:upload
```

It uploads each recording whose key isn't in the bucket yet, with `Content-Type: audio/mp4` and `Cache-Control: public, max-age=31536000, immutable`, and writes its key into the recitation's `audio` field. A key already there holds the same bytes, so it's left alone.

`bun run content:check` warns about a recording that isn't uploaded yet, and fails when the local source isn't the uploaded recording its key names. `bun run audio:verify` asks `audio.shawared.com` for every recording the content names as shawared.com's player does, a ranged request from its origin, and fails unless each is uploaded and served with CORS for shawared.com and its immutable cache. Deploys run it first, so a recording that isn't uploaded stops the deploy instead of breaking the player.

## Checks

`.github/workflows/check.yml` runs `bun run check` on pull requests and on the merged commit before deployment. It then builds one production web bundle in `apps/app/.expo/smoke`. The smoke test opens the Arabic home page and one poem in Arabic and English, checks the published verse data and requests the first byte of its public recording. It selects a changed poem with audio when available, falling back to the newest recorded poem. The deployment workflow builds the complete static site into `apps/app/dist`.

## Deploys

Each commit pushed to main deploys once its checks pass. When a release pull request's merge tags the apps, the same run deploys that commit and releases the apps from it; if a later push's run tags it instead, that run deploys its own commit and releases the apps from the tagged one ([releasing](releasing.md)). `.github/workflows/release-please.yml` runs `check.yml` on the pushed commit, marks it with a **Checks** status saying how they ended, and once they passed calls `.github/workflows/web.yml`, which:

1. gets `SHAWARED_WEB_DEPLOY_TOKEN` from the vault, a token that can deploy the `shawared-web` Worker and nothing else;
2. compares the commit with the one live (`scripts/deploy-order.ts`);
3. checks `audio.shawared.com` serves every recording (`audio:verify`), builds the release, and deploys it with `wrangler deploy --message <commit> --tag <its first 12 digits>`;
4. runs `scripts/check-live.ts --sample` against five live targets including the home page for its build scripts, the published catalog, the newest recorded poem in Arabic and English, and its recording. Deployment retries while a location catches up.

The site only moves forward along main. Each deploy records its full commit SHA as its Worker version's message, and `deploy-order.ts` reads the commit of the version serving all of the site's traffic, then asks GitHub how the new commit compares:

| The commit, against the live one | What happens |
| --- | --- |
| Newer | It deploys. |
| The same | Nothing uploads; the site is checked again, which is what re-running a deploy whose live check failed does. |
| Older | It's skipped: a newer commit is live. |
| Diverged, or the live version records no commit, or traffic is split between versions | The run fails; sort the site out by hand first. |

Deploys wait for each other in one queue (`queue: max`, up to 100) from reading the live commit to checking the site, so none can go live in between. GitHub starts queued runs roughly in order but doesn't promise it, so a commit that waited behind a newer one is skipped instead of putting the site back.

For a full audit, run `bun scripts/check-live.ts` against the completed release build. It also verifies the sitemap and app-links files, all sitemap addresses, a poem's loader, a hashed script's cache headers and the 404 response.

### Who deploys

The vault serves the deploy token only in runs Ali (AliOsm) started: his pushes to main, and his runs of the workflows by hand. When someone else pushes, the checks still run and set the status, and the run ends with a note instead of deploying. Re-running it doesn't help, as a re-run keeps the pusher's identity. Ali deploys it by running **Release web** on main (Actions, Run workflow), which deploys main's newest commit once its **Checks** passed.

### By hand

With your Wrangler login, from a clean checkout of a main commit:

```sh
bun run audio:verify && bun run web:build:release
bun run --cwd apps/app deploy --message "$(git rev-parse HEAD)" --tag "$(git rev-parse --short=12 HEAD)"
bun scripts/check-live.ts
```

Always pass the full SHA as the message: without it, the next deploy stops because the live version doesn't record its commit.

To go back, revert the change on main: the revert is a new commit and deploys like any other. `bun run --cwd apps/app wrangler rollback` goes back at once, to a version that recorded its commit; the next push deploys main again.

### Vault access check

Run **Release please** on main with **access-check** ticked. It deploys nothing: it checks that the vault gives `web.yml`'s jobs Shawared's deploy token, and refuses them Mofied's, the store secrets and the audio upload keys.
