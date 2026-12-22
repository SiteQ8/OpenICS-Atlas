# Quick start

The atlas is a static page. Open https://siteq8.github.io/OpenICS-Atlas/ or serve it from a clone:

```bash
python3 -m http.server --directory docs 8000
```

Then open http://localhost:8000.

## The first version

The folder `app/` is a Next.js prototype with four protocols and the same made up counts. It needs Node.js 18 or later.

```bash
npm install
npm run dev
```

The route `/api/shodan` answers with the sample counts. It does not call Shodan, and it needs no key.
