import { DiscordSDK } from "@discord/embedded-app-sdk";
import { config } from "../config";

// What the rest of the app needs after login.
export interface DiscordSession {
    accessToken: string;
    user: {
        id: string;
        username: string;
        global_name?: string | null;
        avatar?: string | null;
    };
}

let session: DiscordSession | null = null;

// Returns the logged-in player, or null if login hasn't finished (or failed).
export function getSession(): DiscordSession | null {
    return session;
}

export async function initializeSdk(): Promise<DiscordSDK> {
    if (typeof config.CLIENT_ID !== "string") {
        throw new Error("Must specify 'CLIENT_ID'");
    }

    const discordSdk = new DiscordSDK(config.CLIENT_ID);
    await discordSdk.ready();
    const { code } = await discordSdk.commands.authorize({
        client_id: config.CLIENT_ID,
        response_type: "code",
        state: "",
        prompt: "none",
        scope: ["identify", "rpc.activities.write", "rpc.voice.read"],
    });

    const response = await fetch("/discord/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
    });
    if (!response.ok) {
        throw new Error("Token exchange failed: " + response.status + " " + (await response.text()));
    }
    
    const { access_token } = await response.json();
    if (!access_token) throw new Error("No access token in response");

    const auth = await discordSdk.commands.authenticate({ access_token });

    if (!auth) throw new Error("Discord authenticate failed");
    // try {
    // await fetch("/api/login", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({ accessToken: access_token })
    // });

    // } catch (e) {
    // console.error("login call failed", e);
    // }

    // Keep the token and user so the page can hand them to Unity.
    session = { accessToken: access_token, user: auth.user };

    return discordSdk;
}