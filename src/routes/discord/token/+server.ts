import { env } from "$env/dynamic/private";
import { error, json } from "@sveltejs/kit";

export async function POST({ request }) {
    // Check the credentials exist in this environment (never print their values).
    const missing: string[] = [];
    if (!env.CLIENT_ID) missing.push("CLIENT_ID");
    if (!env.CLIENT_SECRET) missing.push("CLIENT_SECRET");
    if (missing.length) {
        return json({ error: "Missing: " + missing.join(", ") }, { status: 500 });
    }

    let code: string | undefined;
    try {
        ({ code } = await request.json());
    } catch {
        return json({ error: "Invalid JSON" }, { status: 400 });
    }
    if (!code) return json({ error: "Missing code" }, { status: 400 });

    const response = await fetch("https://discord.com/api/oauth2/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
            client_id: env.CLIENT_ID,
            client_secret: env.CLIENT_SECRET,
            grant_type: "authorization_code",
            code,
        }),
    });

    const text = await response.text();
    const clientId = env.CLIENT_ID?.trim();
    const clientSecret = env.CLIENT_SECRET?.trim();

    if (!response.ok) {
        console.error("Discord token error:", response.status, text);
        // TEMPORARY while debugging: send Discord's reason back so it shows on screen.
        // Once login works, replace the detail with a generic message.
    return json(
    {
        error: "Discord said: " + text,
        debug: {
                clientId,
                secretLength: env.CLIENT_SECRET!.length,
                trimmedLength: clientSecret!.length,
            },
            },
            { status: 502 },
        );
    }

    const { access_token } = JSON.parse(text);
    console.log("DEV TOKEN:", access_token);
    return json({ access_token });
}

export async function GET() {
    throw error(405, "My dude, you can't do that here.");
}