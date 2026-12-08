<script lang="ts">
  import { legal } from "$lib/legal";

  export let title: string;
  export let current: "terms" | "privacy";
</script>

<svelte:head>
  <title>{title} | {legal.appName}</title>
  <meta
    name="description"
    content="{title} for {legal.appName}, a racing game for Discord."
  />
</svelte:head>

<!--
	The scroller is fixed to the viewport so these pages scroll even if a global
	style (for example the game page's overflow: hidden) is applied to the body.
-->
<div class="scroller">
  <main class="doc">
    <header>
      <p class="app">{legal.appName}</p>
      <h1>{title}</h1>
      <div class="kerb" aria-hidden="true"></div>
      <p class="meta">Last updated {legal.lastUpdated}</p>
    </header>

    <slot />

    <footer>
      {#if current === "terms"}
        <a href="/privacy">Privacy Policy</a>
      {:else}
        <a href="/terms">Terms of Service</a>
      {/if}
      <a href="mailto:{legal.contactEmail}">Contact us</a>
    </footer>
  </main>
</div>

<style>
  .scroller {
    --bg: #f6f7f9;
    --ink: #15181d;
    --muted: #566070;
    --rule: #d8dce3;
    --tint: #eceef2;
    --accent: #c4122f;
    --link: #0a56c9;

    position: fixed;
    inset: 0;
    overflow-y: auto;
    background: var(--bg);
    color: var(--ink);
    font-family:
      system-ui,
      -apple-system,
      "Segoe UI",
      Roboto,
      "Noto Sans Thai",
      "Helvetica Neue",
      Arial,
      sans-serif;
    font-size: 1.0625rem;
    line-height: 1.65;
    -webkit-text-size-adjust: 100%;
  }

  @media (prefers-color-scheme: dark) {
    .scroller {
      --bg: #101216;
      --ink: #e9ebef;
      --muted: #a0a8b5;
      --rule: #2b313a;
      --tint: #181c22;
      --accent: #ff4a5e;
      --link: #7db2ff;
    }
  }

  .doc {
    box-sizing: border-box;
    max-width: 42rem;
    margin: 0 auto;
    padding: 3rem 1.25rem 4rem;
    text-align: left;
  }

  header {
    margin-bottom: 2rem;
  }

  .app {
    margin: 0 0 0.25rem;
    color: var(--muted);
    font-weight: 600;
    font-size: 0.95rem;
  }

  h1 {
    margin: 0;
    font-size: clamp(2rem, 6vw, 2.75rem);
    line-height: 1.1;
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  /* Kerb stripe: the one bit of personality on the page. */
  .kerb {
    height: 8px;
    margin: 1rem 0 0.75rem;
    border-radius: 1px;
    background: repeating-linear-gradient(
      90deg,
      var(--accent) 0 18px,
      var(--bg) 18px 36px
    );
    outline: 1px solid var(--rule);
  }

  .meta {
    margin: 0;
    color: var(--muted);
    font-size: 0.9rem;
  }

  .doc :global(h2) {
    margin: 2.5rem 0 0.5rem;
    font-size: 1.25rem;
    line-height: 1.3;
    font-weight: 700;
  }

  .doc :global(p),
  .doc :global(ul) {
    margin: 0.75rem 0;
  }

  .doc :global(ul) {
    padding-left: 1.25rem;
  }

  .doc :global(li) {
    margin: 0.4rem 0;
  }

  .doc :global(a) {
    color: var(--link);
    text-underline-offset: 0.15em;
  }

  .doc :global(code) {
    padding: 0.1em 0.35em;
    border-radius: 4px;
    background: var(--tint);
    font-size: 0.92em;
  }

  .doc :global(.glance) {
    margin: 0 0 1rem;
    padding: 0.5rem 1.25rem 0.75rem;
    border-left: 4px solid var(--accent);
    background: var(--tint);
  }

  .doc :global(.glance p:first-child) {
    margin-top: 0.5rem;
  }

  .doc :global(.note) {
    color: var(--muted);
    font-size: 0.92rem;
  }

  footer {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.5rem;
    margin-top: 3.5rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--rule);
    font-size: 0.95rem;
  }

  footer a {
    color: var(--link);
    text-underline-offset: 0.15em;
  }
</style>
