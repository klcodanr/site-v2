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

 - Argo / Kimodo - the primary challenge with these two is complexity. Both require significantly more to run and Argo at least has a UI that only a cenobyte would love

 - Dockhand Git Sync - Dockhand does suppport syncing git stacks on schedules or via webhooks. Webhooks are nice but require one additional webhook per deployed stack and require manual setup for each stack. Scheduled syncs are reasonable for regular updates but dont give you a good correlation of this commit -> this stack update. This was my initial approach until I was annoyed enough with having to update git and then log in to Dockhand to deploy.


## Connecting GitHub Actions to the HomeLab


