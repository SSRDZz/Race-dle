import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

//Log-in to the game, send userID and name to db,record first time only.
//unity send access token after logged-in
export const POST: RequestHandler = async ({ request, platform }) => {
    const db = platform?.env?.DB;
    if (!db) throw error(500, 'Database not available');

    let body: any;
    try {
        body = await request.json();
    } catch {
        throw error(400, 'Invalid JSON');
    }

    const accessToken = String(body.accessToken ?? '');
    if (!accessToken) throw error(401, 'Missing token');

    // Ask Discord who this token belongs to. The client can't fake this.
    const res = await fetch('https://discord.com/api/users/@me', {
        headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (!res.ok) throw error(401, 'Invalid Discord token');

    const me = (await res.json()) as {
        id: string;
        username: string;
        global_name?: string | null;
    };

    const userId = me.id;
    const username = (me.global_name || me.username).slice(0, 20);

    await db
        .prepare(
            `INSERT INTO users (user_id, username)
             VALUES (?1, ?2)
             ON CONFLICT(user_id) DO UPDATE SET username = excluded.username`
        )
        .bind(userId, username)
        .run();

    return json({ ok: true });
};

// Unity get user data from db
//maybe no use.
export const GET: RequestHandler = async ({ platform }) => {
    const db = platform?.env?.DB;
    if (!db) throw error(500, 'Database not available');

    const { results } = await db
        .prepare(
            `SELECT user_id, usernam FROM users
             WHERE day = ?1 ORDER BY time_ms ASC LIMIT 50`
        )
        .bind(today())
        .all();

    return json(results);
};