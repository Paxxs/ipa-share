# IPA Share

GitHub Releases-backed iOS IPA distribution site built with Next.js and shadcn/ui.

## Configure and publish

Copy `.env.example` to `.env.local` and set `GITHUB_REPOSITORY` to the repository containing the Releases. For a private repository, configure a fine-grained `GITHUB_TOKEN` with read access to repository contents. `CHINA_PROXY_BASE_URL` optionally changes the experimental China download prefix; it defaults to `https://shturl.cc/`. Configure the same variables in Vercel Project Settings → Environment Variables.

Upload signed `.ipa` files to a GitHub Release. The included `.github/workflows/index-release.yml` extracts each app's bundle identifier, display name, and version, then attaches `ipa-share-metadata.json` to the Release. The workflow requires `contents: write` permission, declared in the workflow file.

The installation manifest points directly to the GitHub IPA asset. OTA installation requires a properly signed IPA, a valid provisioning profile for the target devices, HTTPS, and user confirmation on the iOS device.

The global download link targets GitHub directly. The experimental China option redirects through the configured public proxy; availability and privacy are not guaranteed.

Run locally with `npm install` and `npm run dev`.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```
