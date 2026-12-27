# DanKlco.com Frontend

## 🚀 Project Structure


```text
/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── Card.astro
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `pnpm install`            | Installs workspace dependencies                  |
| `pnpm dev`                | Starts local dev server at `localhost:4321`      |
| `pnpm build`              | Builds your production site to `./dist/`         |
| `pnpm preview`            | Previews your build locally, before deploying    |
| `pnpm astro ...`           | Runs CLI commands like `astro add`, `astro check`|
| `pnpm lint`               | Lints JavaScript and TypeScript with Oxlint       |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
