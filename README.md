# Race-dle

This is my Daily challenge 2D racing game. Built for Discord Activity using the template from [Reinhardt Weyers's unity-discord-template](https://github.com/0xRetroDev/unity-discord-template).

# What did I do?

- Developed a 2D top-down racing game in Unity (WebGL build)
- Integrated the game as a Discord Activity using the Discord Embedded App SDK, with a SvelteKit host page.
- Deployed the WebGL build to Cloudflare Pages, with automatic deployments from GitHub via `@sveltejs/adapter-cloudflare`.
- Designed and implemented a daily leaderboard backend using Cloudflare D1 (SQLite-based), storing each player's best lap time per track per day.
- Authenticated players through Discord OAuth2 so scores are tied to their Discord identity.

# Svelcordity

Svelcordity is a template repository with a simple setup for integrating your Discord Activity with SvelteKit. This project utilizes a Unity WebGL build to display your Discord activity seamlessly. As an example, a roguelike game built with Unity is included in this template.

Text guide not your cup of tea? Try the [video tutorial](https://www.youtube.com/watch?v=HLRsdLQW4y4)! :)  
[![Watch the video](https://img.youtube.com/vi/HLRsdLQW4y4/hqdefault.jpg)](https://www.youtube.com/watch?v=HLRsdLQW4y4)

## Features

- Easy integration of Discord Activity with SvelteKit
- Unity WebGL build for interactive content
- Minimal setup and configuration required
- Includes a [sample roguelike game built with Unity](https://github.com/Chizaruu/Unity-RL-Tutorial)

## Prerequisites

- Unity Editor
- Node.js
- npm (Node Package Manager)
- GitHub Desktop (optional, but recommended for easier repository management)

---

In the words of Todd Howard, it just works.
