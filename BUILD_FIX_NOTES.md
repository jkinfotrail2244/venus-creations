# Venus Creation build fix

The previous build imported `Instagram` and `Facebook` from `lucide-react`. Those brand icons are not exported by lucide-react, so the Vite production build failed with `MISSING_EXPORT`.

This revision removes those invalid imports and uses small inline SVG components (`InstagramIcon` and `FacebookIcon`) for the social links. No other website functionality or styling has been intentionally changed.

## Run on Windows

Open PowerShell in the folder containing `package.json` and run:

```powershell
npm install
npm run dev
```

For a production compilation check:

```powershell
npm run build
```

The social links currently point to generic Instagram and Facebook homepages. Replace these URLs with the studio's official profile URLs before launch.
