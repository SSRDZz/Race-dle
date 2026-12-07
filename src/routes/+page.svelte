<script lang="ts">
  import { onMount } from "svelte";
  import { DiscordHelper } from "$lib/utils/DiscordHelper";
  import { config } from "$lib/config";
  import { getSession } from "$lib/utils/initializeSdk";

  let unityCanvas: any;
  let unityInstance: any;
  let discordHelper: DiscordHelper;
  let tokenSent = false;
  let debugMsg = "starting...";
  let loginError = "";

  function sendTokenToUnity() {
    const session = getSession();
    debugMsg = `unity:${!!unityInstance} session:${!!session} sent:${tokenSent}`;
    // console.log("[page] sendTokenToUnity", {
    //   unity: !!unityInstance,
    //   session: !!session,
    //   alreadySent: tokenSent,
    // });
    if (!unityInstance || !session || tokenSent) return;
    const u = session.user;
    unityInstance.SendMessage(
      "ScoreClient",
      "SetSession",
      JSON.stringify({
        accessToken: session.accessToken,
        id: u.id,
        displayName: u.global_name ?? u.username,
      }),
    );
    tokenSent = true;
    debugMsg += " -> sent";
  }

  onMount(() => {
    try {
      discordHelper = new DiscordHelper();
      discordHelper
        .setupParentIframe()
        .then(() => sendTokenToUnity())
        .catch((e) => {
          console.warn("Discord login failed:", e);
          loginError = " | login failed: " + (e?.message ?? JSON.stringify(e));
        });
    } catch (e) {
      console.warn("Not running inside Discord:", e);
    }
    initializeUnity();
  });

  function initializeUnity() {
    // Load the WebGL.loader.js script
    const script = document.createElement("script");
    script.src = "/Build/Built_Game.loader.js";
    script.async = true;
    script.onload = () => {
      const createUnityInstance = (window as any).createUnityInstance;
      createUnityInstance(unityCanvas, {
        dataUrl: "/Build/Built_Game.data.unityweb",
        frameworkUrl: "/Build/Built_Game.framework.js.unityweb",
        codeUrl: "/Build/Built_Game.wasm.unityweb",
        streamingAssetsUrl: "StreamingAssets",
        companyName: config.COMPANY_NAME,
        productName: config.PRODUCT_NAME,
        productVersion: config.PRODUCT_VERSION,
      }).then((instance: any) => {
        unityInstance = instance;
        sendTokenToUnity();
      });
    };
    document.body.appendChild(script);

    if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
      // Mobile device style: fill the whole browser client area with the game canvas:
      var meta = document.createElement("meta");
      meta.name = "viewport";
      meta.content =
        "width=device-width, height=device-height, initial-scale=1.0, user-scalable=no, shrink-to-fit=yes";
      document.getElementsByTagName("head")[0].appendChild(meta);

      unityCanvas = document.querySelector("#unity-canvas");
      unityCanvas.style.width = "100%";
      unityCanvas.style.height = "100%";
      unityCanvas.style.position = "fixed";
      document.body.style.textAlign = "left";
    }
  }
</script>

<body>
  <canvas
    bind:this={unityCanvas}
    id="unity-canvas"
    tabindex="-1"
    width="960"
    style="
            width: 100vw;
            height: 100vh;
            background: #000;
        "
  ></canvas>
  <div
    style="position:fixed;top:0;left:0;z-index:9999;color:#0f0;font:12px monospace;background:#000a;padding:2px 6px;pointer-events:none"
  >
    {debugMsg}
    {loginError}
  </div>
</body>

<style>
  body {
    margin: 0px;
    background-color: #000000;
    padding: 0px;
    text-align: center;
    border: 0;
    height: 100vh;
    width: 100vw;
    overflow: hidden;
  }
</style>
