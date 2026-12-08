<script lang="ts">
  import LegalPage from "$lib/components/LegalPage.svelte";
  import { legal } from "$lib/legal";
</script>

<LegalPage title="Terms of Service" current="terms">
  <div class="glance">
    <p><strong>The short version</strong></p>
    <ul>
      <li>
        {legal.appName} is a free racing game that you play as a Discord Activity.
      </li>
      <li>Play fair. No bots, cheats or exploiting bugs.</li>
      <li>We can remove results or block access if these rules are broken.</li>
      <li>The game is provided as is, and it can change or go offline.</li>
      <li>
        {legal.appName} is an independent project and isn’t affiliated with Discord.
      </li>
    </ul>
    <p class="note">
      This summary is for convenience. The full terms below are what apply.
    </p>
  </div>

  <h2>1. About these terms</h2>
  <p>
    These Terms of Service (the “Terms”) are an agreement between you and {legal.operatorName}
    (“we”, “us”), who runs {legal.appName} (the “Game”). By launching or using the
    Game, you agree to these Terms. If you don’t agree, please don’t use the Game.
  </p>
  <p>
    Our <a href="/privacy">Privacy Policy</a> explains how we handle personal data.
    It is part of these Terms.
  </p>

  <h2>2. Discord and this Game</h2>
  <p>
    The Game runs as an Activity inside Discord, so your use of Discord is also
    covered by Discord’s own
    <a
      href="https://discord.com/terms"
      target="_blank"
      rel="noopener noreferrer">Terms of Service</a
    >,
    <a
      href="https://discord.com/privacy"
      target="_blank"
      rel="noopener noreferrer">Privacy Policy</a
    >
    and
    <a
      href="https://discord.com/guidelines"
      target="_blank"
      rel="noopener noreferrer">Community Guidelines</a
    >. If these Terms conflict with Discord’s terms about Discord’s own
    services, Discord’s terms win for those services.
  </p>
  <p>
    {legal.appName} is an independent project. It is not made, endorsed or sponsored
    by Discord Inc. “Discord” is a trademark of Discord Inc.
  </p>

  <h2>3. Who can play</h2>
  <p>
    You must be at least 13 years old and meet the minimum age required to use
    Discord in your country. If you are under the age of majority where you
    live, you need a parent or legal guardian’s permission to use the Game, and
    they agree to these Terms on your behalf. We don’t knowingly allow children
    under 13 to use the Game.
  </p>

  <h2>4. Your Discord account</h2>
  <p>
    You sign in to the Game with your Discord account, using Discord’s own
    authorization screen. You are responsible for your Discord account and for
    what happens through it. We never see your Discord password. You can stop
    using the Game at any time and remove it from your authorized apps in
    Discord’s settings.
  </p>

  <h2>5. The Game</h2>
  <p>
    {legal.appName} is a top-down racing game with a daily challenge. It is free
    to play. We may add, change or remove features, reset or pause daily challenges,
    or shut the Game down at any time. We don’t promise that the Game will always
    be available, free of bugs, or that your results will be kept.
  </p>

  <h2>6. Fair play and acceptable use</h2>
  <p>You agree not to:</p>
  <ul>
    <li>
      cheat, including using bots, scripts, macros, modified clients, memory
      editors, or any tool that plays or provides input for you or changes how
      the Game behaves;
    </li>
    <li>
      exploit bugs or glitches to get results that normal play couldn’t achieve
      (please report them to us instead);
    </li>
    <li>
      submit fake results, or tamper with how results are produced, sent or
      stored;
    </li>
    <li>
      attack, overload, probe or try to gain unauthorized access to the Game,
      our hosting, or other people’s accounts;
    </li>
    <li>
      copy, decompile or extract the Game’s code or assets, except where the law
      allows it despite this restriction;
    </li>
    <li>
      harass or abuse other players, or use a name or avatar that breaks
      Discord’s Community Guidelines (names and avatars come from Discord and
      may be shown to other players);
    </li>
    <li>
      try to get around Discord’s privacy, safety or security features; or
    </li>
    <li>use the Game to break any law or Discord’s terms.</li>
  </ul>

  <h2>7. Results and leaderboard</h2>
  {#if legal.leaderboardEnabled}
    <p>
      The Game records your daily results (for example, lap times) and shows
      them on a leaderboard together with your Discord display name and avatar.
      Other players can see this information.
    </p>
    <p>
      We decide whether a result is valid. We may remove results, reset
      leaderboards or restrict your access if we reasonably believe that the
      rules in section 6 were broken, or that a bug affected the result. Results
      have no monetary value, and there are no prizes unless we announce them
      separately.
    </p>
  {:else}
    <p>
      The Game doesn’t currently keep a leaderboard. If we add one, we will
      update these Terms and the Privacy Policy before it goes live, and the
      rules in section 6 will apply to it.
    </p>
  {/if}

  <h2>8. Ownership and your license to play</h2>
  <p>
    The Game, including its code, art, sound, design and name, belongs to {legal.operatorName}
    or our licensors and is protected by copyright and other laws. We give you a
    personal, non-exclusive, non-transferable and revocable license to play the Game
    through Discord for your own non-commercial use.
  </p>
  <p>
    The Game is built with third-party tools and software, such as the Unity
    engine and Discord’s Embedded App SDK, which belong to their owners and are
    used under their licenses.
  </p>
  <p>
    You don’t upload content to the Game. Your name and avatar come from
    Discord. If you send us feedback or ideas, we may use them without owing you
    anything.
  </p>

  <h2>9. Third-party services</h2>
  <p>
    The Game depends on services we don’t control, including Discord and our
    hosting provider. We aren’t responsible for their outages, changes or
    actions. Any links to other websites are for convenience and aren’t an
    endorsement.
  </p>

  <h2>10. Ending your access</h2>
  <p>
    You can stop using the Game at any time. We may suspend or end your access
    if you break these Terms, if we need to protect the Game or other players,
    if the law requires it, or if we shut the Game down. Where it’s reasonable
    and allowed, we will tell you why and give notice. If you think we made a
    mistake, email us at
    <a href="mailto:{legal.contactEmail}">{legal.contactEmail}</a> and we will review
    it.
  </p>
  <p>
    Sections that by their nature should continue after your access ends (such
    as ownership, disclaimers, liability and governing law) continue to apply.
  </p>

  <h2>11. Disclaimers</h2>
  <p>
    We provide the Game “as is” and “as available”. As far as the law allows, we
    don’t give any warranty about the Game, including that it will be
    error-free, uninterrupted, secure, or suited to a particular purpose.
    Nothing in these Terms removes rights you have under laws that can’t be
    excluded, including consumer protection laws.
  </p>
  <p>
    The Game is only a game. Driving in the Game says nothing about how to drive
    on real roads. Please take breaks when you play.
  </p>

  <h2>12. Limit on our liability</h2>
  <p>
    To the extent the law allows, we are not liable for indirect or
    consequential losses, or for lost progress, lost results or downtime,
    including downtime of Discord or our hosting provider. To the extent the law
    allows, our total liability to you for any claim about the Game is limited
    to the amount you paid us for the Game in the three months before the claim.
    The Game is currently free, so that amount is zero.
  </p>
  <p>
    None of this excludes or limits liability that the law doesn’t allow us to
    exclude or limit, including liability for our own intentional misconduct or
    gross negligence, or for death or personal injury.
  </p>

  <h2>13. Changes to the Game and these Terms</h2>
  <p>
    We may update these Terms, for example to reflect changes to the Game, the
    law or security needs. We will change the “Last updated” date at the top. If
    a change materially affects your rights, we will give reasonable notice (in
    the Game or on this page) before it takes effect, unless it is urgent for
    legal or security reasons. If you keep using the Game after a change takes
    effect, you accept the new Terms. If you don’t agree, stop using the Game.
  </p>

  <h2>14. Governing law and disputes</h2>
  <p>
    These Terms are governed by the laws of {legal.operatorCountry}. If you have
    a problem, please email us first at
    <a href="mailto:{legal.contactEmail}">{legal.contactEmail}</a>
    so we can try to sort it out informally. If we can’t, the competent courts
    of {legal.operatorCountry} will decide the dispute. If you are a consumer, this
    doesn’t take away any mandatory rights you have under the law of the country
    where you live.
  </p>

  <h2>15. General</h2>
  <p>
    These Terms and the Privacy Policy are the whole agreement between you and
    us about the Game. If a part of these Terms is found to be unenforceable,
    the rest stays in effect. If we don’t enforce a right straight away, we
    haven’t given it up. You may not transfer your rights under these Terms. We
    may transfer ours, for example if the Game is handed over to another
    developer.
  </p>

  <h2>16. Contact</h2>
  <p>
    Questions about these Terms? Email <a href="mailto:{legal.contactEmail}"
      >{legal.contactEmail}</a
    >.
  </p>
</LegalPage>
