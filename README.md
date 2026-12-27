# DanKlco.com

This site is created with [Astro](https://astro.build/) and [SST](https://docs.sst.dev/).

## 🚀 Setup

This project requires:

 - [Node v20](https://nodejs.org/en/learn/getting-started/how-to-install-nodejs)
 - [AWS CLI](https://aws.amazon.com/cli/)
 - An AWS Account or an AWS Access Key

To get setup:

 - switch to Node 20 manually or via `nvm use`
 - update your `~/.aws/credentials` to have an AWS Access Key in the scope `danklco`
 - run `corepack enable` to activate the repository-pinned pnpm version
 - run `pnpm install`

## 📁 Project Structure

- [packages/frontend](packages/frontend) - Website code and content
- [packages/functions](packages/functions/) - Serverless lambda functions
- [stacks](stacks/) - SST Stacks (currently only one)

## 🪄 Commands

All commands are run from the root of the project, from a terminal:

| Command                               | Action                                           |
| :------------------------------------ | :----------------------------------------------- |
| `pnpm install`                        | Installs dependencies                            |
| `pnpm build`                          | Builds (not deploys) the code in all projects    |
| `pnpm dev`                            | Starts local SST dev server                      |
| `pnpm dev:site`                       | Starts the Astro site on port 4321               |
| `pnpm lint`                           | Lints JavaScript and TypeScript with Oxlint       |
| `pnpm format` / `pnpm format:check`   | Formats files / checks formatting with Oxfmt     |
| `pnpm knip`                           | Detects unused files, exports, and dependencies  |
