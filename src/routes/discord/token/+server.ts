import { env } from "$env/dynamic/private";
import { error, json } from "@sveltejs/kit";

export async function POST({ request }) {
    // Check the credentials exist in this environment (never print their values).
    if (!env.CLIENT_ID || !env.CLIENT_SECRET) {
        return json(
            { error: "Server is missing CLIENT_ID or CLIENT_SECRET" },
            { status: 500 },
        );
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

    if (!response.ok) {
        console.error("Discord token error:", response.status, text);
        // TEMPORARY while debugging: send Discord's reason back so it shows on screen.
        // Once login works, replace the detail with a generic message.
        return json({ error: "Discord said: " + text }, { status: 502 });
    }

    const { access_token } = JSON.parse(text);
    return json({ access_token });
}

export async function GET() {
    throw error(405, "My dude, you can't do that here.");
}