# Nexus Real Estate Partner

A five-page Next.js design preview. The inquiry form validates locally and shows a preview notice. It sends and stores no submissions. The site requires no database or credentials.

## Local setup

Use Node.js 20.9 or newer with npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks and production preview

```sh
npm audit
npm run typecheck
npm run lint
npm run build
npm start
```

For deployment, set the optional `NEXT_PUBLIC_SITE_URL` to the confirmed public origin before building to enable canonical URLs. The build fetches the existing site fonts through Next.js.
