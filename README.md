# AirPlay Server website

Static landing page for [AirPlay Server](https://github.com/xenos1337/AirPlayServer), a free and open-source AirPlay receiver for Windows. The site explains the app, shows real screenshots, and provides a direct download for the Windows installer.

It uses semantic HTML, CSS, and a small amount of vanilla JavaScript. There is no build step, package manager, framework, or backend.

## Project structure

```text
.
├── index.html                      # Page content and metadata
├── style.css                       # Design system, layout, responsive rules
├── script.js                       # Checksum copy interaction
├── AirPlayServer-Setup-x64.exe     # Downloadable Windows installer
├── assets/
│   ├── favicon.svg
│   ├── fonts/                      # Self-hosted WOFF2 fonts and OFL licenses
│   └── images/                     # App screenshots, icon, social preview
├── AGENTS.md
└── README.md
```

## Local preview

Serve the project root with any static file server. Do not open `index.html` directly with `file://`, because the font preloads and download behavior should match a hosted site.

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Then open `http://127.0.0.1:4173/`.

## Deploy to GitHub Pages

1. Push this directory to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, then select the branch and the repository root (`/`).
4. Save and wait for the deployment to finish.

The page is fully static and uses relative paths, so it works from a project subpath such as `https://username.github.io/repository/` without configuration.

Once the final public URL is known:

- Add `og:url` and a canonical link in `index.html`.
- Change the `og:image` and `twitter:image` values to absolute URLs. Some social scrapers do not resolve relative image paths.

## Updating the download

The installer is served directly from this repository at the project root. When releasing a new installer:

1. Replace `AirPlayServer-Setup-x64.exe` with the new file.
2. Update the version, size, and checksum in `index.html`. The version and size appear in the hero metadata, the download file facts, and the download button label.
3. Update all three installer links: the header button, the hero button, and the main download button. If the filename changes, update the `href` and `download` attributes too.

Get the current file size and checksum on Windows:

```powershell
(Get-Item -LiteralPath '.\AirPlayServer-Setup-x64.exe').Length
(Get-FileHash -Algorithm SHA256 -LiteralPath '.\AirPlayServer-Setup-x64.exe').Hash
```

Current file:

- Version: `1.4.1`
- Size: `5,015,918` bytes (`4.8 MB`)
- SHA-256: `C304D3C4206CBBC5C34C8B01E7421C63027FFEAFE1A0D50EA6B8479045DD4198`

The portable ZIP is linked from the upstream GitHub Releases page rather than hosted in this repository. Keep the local installer in the repository so the direct download works on GitHub Pages.

## Credits and licenses

- Screenshots and application icon come from the upstream [AirPlay Server repository](https://github.com/xenos1337/AirPlayServer).
- Typography: **Familjen Grotesk** and **JetBrains Mono**, self-hosted from `assets/fonts/` under the SIL Open Font License 1.1. License texts are included alongside the font files.
- The upstream application is MIT-licensed; bundled third-party components keep their own licenses. See the [third-party notices](https://github.com/xenos1337/AirPlayServer/blob/master/THIRD_PARTY_NOTICES.md).
- This website is for an independent, unofficial receiver and is not affiliated with Apple Inc. Apple, AirPlay, iPhone, iPad, and Mac are trademarks of Apple Inc.
