# dev-assets

Files served **only by the development build** (`ng serve`, `npm run watch`),
added in `angular.json` -> `build.configurations.development.assets`.
Production builds (`ng build`, prerender, deploy) never copy them.

- `com.chrome.devtools.json` -> `/.well-known/appspecific/com.chrome.devtools.json`.
  Chrome DevTools requests this URL automatically. Without a real file the dev
  server answered with the SPA fallback (index.html); because the URL ends in
  `.json`, Vite's JSON plugin then tried to parse index.html's inline `<style>`
  and showed the "[plugin:vite:json] Failed to parse JSON file" overlay.
