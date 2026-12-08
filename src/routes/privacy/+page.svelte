<script lang="ts">
  import LegalPage from "$lib/components/LegalPage.svelte";
  import { legal } from "$lib/legal";
</script>

<LegalPage title="Privacy Policy" current="privacy">
  <div class="glance">
    <p><strong>The short version</strong></p>
    <ul>
      <li>
        We use your basic Discord profile (such as your ID, name and avatar) to
        sign you in and run the game.
      </li>
      <li>We don’t sell your data, and we don’t show ads.</li>
      <li>
        We never ask for your password, read your messages or listen to voice
        chat.
      </li>
      <li>
        You can ask us to delete your data at any time by emailing
        <a href="mailto:{legal.contactEmail}">{legal.contactEmail}</a>.
      </li>
    </ul>
    <p class="note">
      This summary is for convenience. The full policy below is what applies.
    </p>
  </div>

  <h2>1. Who we are</h2>
  <p>
    {legal.operatorName}, based in {legal.operatorCountry}, runs {legal.appName}
    (the “Game”). For the personal data described in this policy, we are the “data
    controller” under Thailand’s Personal Data Protection Act B.E. 2562 (2019) (the
    “PDPA”). You can reach us at
    <a href="mailto:{legal.contactEmail}">{legal.contactEmail}</a>. We haven’t
    appointed a data protection officer, so please send any privacy questions or
    requests to that address.
  </p>

  <h2>2. What this policy covers</h2>
  <p>
    This policy covers the Game and the website where it is hosted, including
    the
    <a href="/terms">Terms of Service</a> and this page. The Game runs inside
    Discord, which is a separate service with its own
    <a
      href="https://discord.com/privacy"
      target="_blank"
      rel="noopener noreferrer">Privacy Policy</a
    >. We don’t control how Discord handles your data. Discord requires
    developers to publish a privacy policy explaining what they do with users’
    information, and this is ours.
  </p>

  <h2>3. Information we collect</h2>
  <p>
    <strong>Discord sign-in information.</strong> When you launch the Game,
    Discord asks you to authorize it. We request these Discord permissions
    (called scopes):
    <code>{legal.discordScopes.join(", ")}</code>. This gives us your basic
    Discord profile, such as your user ID, username, display name and avatar.
    Discord sends our server a one-time authorization code, which our server
    swaps for an access token. We use the token during your session to load your
    profile, and we don’t store it.
  </p>
  {#if legal.leaderboardEnabled}
    <p>
      <strong>Game results.</strong> We store your daily results (for example, lap
      times and the date of the challenge), linked to your Discord user ID, display
      name and avatar, so we can build the leaderboard.
    </p>
  {:else}
    <p>
      <strong>Game results.</strong> The Game currently runs in your browser and
      doesn’t send your results to our servers to be stored. If that changes, we
      will update this policy before it does.
    </p>
  {/if}
  <p>
    <strong>Technical information.</strong> Like most websites, our hosting provider
    processes technical information to deliver and protect the site, such as your
    IP address, browser and device type, the pages and files requested, and timestamps.
    This appears in server logs and error reports.
  </p>
  <p>
    <strong>Information stored on your device.</strong> The Game is a browser app.
    Your browser may store game files in its cache so the Game loads faster. We don’t
    use advertising or tracking cookies, and we don’t use third-party analytics.
  </p>
  <p>
    We only receive what the permissions listed above allow. We never receive
    your Discord password, and we don’t read your messages, listen to voice chat
    or collect payment details.
  </p>

  <h2>4. How we use information, and why</h2>
  <ul>
    <li>
      <strong>To sign you in and run the Game</strong> (to provide the service you
      asked for): your Discord profile information.
    </li>
    {#if legal.leaderboardEnabled}
      <li>
        <strong>To show the leaderboard</strong> (to provide the service): your results,
        display name and avatar.
      </li>
    {/if}
    <li>
      <strong>To keep the Game secure and fair</strong> (our legitimate
      interests): technical information{#if legal.leaderboardEnabled}
        and results{/if}, to detect cheating, abuse and attacks, and to fix
      bugs.
    </li>
    <li>
      <strong>To follow the law</strong>: when we are legally required to.
    </li>
  </ul>
  <p>
    By authorizing the Game in Discord, you agree to us using your profile
    information in these ways. You can withdraw that consent at any time by
    removing the Game from your authorized apps in Discord and asking us to
    delete your data (see section 9).
  </p>
  <p>
    We don’t use your information for advertising, profiling or automated
    decisions, we don’t contact you outside Discord, and we don’t sell, rent or
    license your information to anyone.
  </p>

  <h2>5. Who we share information with</h2>
  <ul>
    {#if legal.leaderboardEnabled}
      <li>
        <strong>Other players:</strong> your display name, avatar and results are
        visible to other players on the leaderboard.
      </li>
    {/if}
    <li>
      <strong>Service providers:</strong> our hosting provider, Cloudflare{#if legal.leaderboardEnabled},
        and the database service that stores leaderboard results{/if}. They
      process information on our behalf to run the Game.
    </li>
    <li>
      <strong>Discord:</strong> the Game runs inside Discord, which handles your
      sign-in and sees your use of the Activity, as described in Discord’s own policy.
    </li>
    <li>
      <strong>Legal and safety:</strong> if the law or a court requires it, or to
      protect the rights and safety of people or the Game.
    </li>
    <li>
      <strong>A new operator:</strong> if the Game is handed over to someone else,
      your information may move with it, and the new operator must follow this policy.
    </li>
  </ul>

  <h2>6. Where information is processed</h2>
  <p>
    We are based in {legal.operatorCountry}, but Discord and our service
    providers run servers in other countries, so your information may be
    processed outside {legal.operatorCountry} and outside the country where you live.
    When information is transferred or stored abroad, we take reasonable steps to
    make sure it stays protected, such as choosing providers with appropriate safeguards.
  </p>

  <h2>7. How long we keep information</h2>
  {#if legal.leaderboardEnabled}
    <p>
      We keep your results and the Discord profile information linked to them
      for {legal.retention}, or until you ask us to delete them, whichever comes
      first. After that we delete or anonymize them.
    </p>
  {:else}
    <p>
      We don’t keep Game results or Discord profile information on our servers.
    </p>
  {/if}
  <p>
    We don’t store access tokens. Server logs are kept by our hosting provider
    for a limited time under its own retention schedule, and we don’t keep
    copies for longer than needed for security and troubleshooting.
  </p>

  <h2>8. Security</h2>
  <p>
    We use HTTPS to protect information in transit, we keep secret keys as
    encrypted settings with our hosting provider instead of in the code, we
    limit who has access, and we collect as little as we can. No system is
    perfectly secure. If a data breach is likely to put your rights at risk, we
    will tell the people affected and the relevant authority as the law
    requires, without undue delay.
  </p>

  <h2>9. Your rights</h2>
  <p>
    Under the PDPA, and under similar laws where you live, you may have the
    right to:
  </p>
  <ul>
    <li>access your personal data and get a copy;</li>
    <li>ask us to correct data that is wrong;</li>
    <li>ask us to delete, destroy or anonymize your data;</li>
    <li>ask us to restrict how we use your data, or object to it;</li>
    <li>ask for your data in a portable format;</li>
    <li>withdraw your consent at any time; and</li>
    <li>
      complain to the Personal Data Protection Committee in {legal.operatorCountry},
      or to the data protection authority where you live.
    </li>
  </ul>
  <p>
    To use any of these rights, email <a href="mailto:{legal.contactEmail}"
      >{legal.contactEmail}</a
    >
    with your Discord user ID and what you would like us to do. We may ask for details
    that only the account holder would know, to check that it’s you. We will reply
    within 30 days, and we don’t charge for requests unless they are clearly excessive.
  </p>
  <p>
    If you don’t want us to use your Discord profile information, you can
    decline the authorization in Discord, but then we can’t sign you in
    {#if legal.leaderboardEnabled}or show your results on the leaderboard{/if}.
  </p>

  <h2>10. Children</h2>
  <p>
    The Game is for people who are at least 13 years old and who meet the
    minimum age to use Discord in their country. We don’t knowingly collect
    personal data from children under 13. If you are a parent or guardian and
    think your child has given us information, email us and we will delete it.
  </p>

  <h2>11. Changes to this policy</h2>
  <p>
    We may update this policy from time to time. We will change the “Last
    updated” date at the top, and if a change is significant we will give notice
    in the Game or on this page before it takes effect. If the law requires your
    consent for a change, we will ask for it again.
  </p>

  <h2>12. Contact</h2>
  <p>
    Questions about this policy or your data? Email
    <a href="mailto:{legal.contactEmail}">{legal.contactEmail}</a>.
  </p>
</LegalPage>
