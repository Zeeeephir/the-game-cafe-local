# The Game Cafe — local-only edition

Offline-capable React/Vite version assembled from the supplied cafe app source. It stores staff login state, categories, menu items, sessions, and orders in this browser's `localStorage`; data is not synced to other devices. Online payments are unavailable. No Firebase credentials or service-account files are included.

## Run on a computer

Requirements: Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the URL Vite prints. Use **Staff login** to enter any name (local owner session), create categories and menu items, then open a customer table route such as `/table/1`. Local browser storage means separate browser profiles/devices will not share data.

```sh
npm run build
npm run preview
```
