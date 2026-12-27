---
title: Automatic HomeLab Syncs with Terraform, Dockhand and GitHub Actions
pubDate: 2026-12-24
lastReviewed: 2026-12-24
published: false
hideInNav: false
tags:
  - Docker
  - "HomeLab "
  - GitHub Actions
  - CI
---
I love having a homelab for hosting media, blocking ads and locally hosting services, but I dont love having to keep containers up to date.

After some trial and error I've found a method that works pretty well to enable a git driven workflow without all of the complexity of Argo or Komodo. 

The method uses GitHub Actions to push updates from a git repository to a Webhook in Dockhand via Cloudflare Mesh to update a terraform stack that synchronizes every other stack's state with the Git repository.

## Alternatives

Why this approach? Well there are plenty of other options:

 - Native Git Compose - we could leverage git compose and have the action update the kmages directly, but this would mean giving the action SSH access to the homelab and building a rwally tight coupling, not ideal. In addition, Dockhand besides providing a nice managment UI provides a nifty secrets integration which allows me to keep all of the secrets in inteliscale making them easy to manage and keep up to date.

 - Argo / Kimodo - 

