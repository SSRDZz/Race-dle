import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

// Server decides the day (UTC) so players can't pick their own.
const today = () => new Date().toISOString().slice(0, 10);

// Save a score. Keeps only each player's best time per day.
export const POST: RequestHandler = async ({ request, platform }) => {
	const db = platform?.env?.DB;
	if (!db) throw error(500, 'Database not available');

	let body: any;
	try {
		body = await request.json();
	} catch {
		throw error(400, 'Invalid JSON');
	}

	const username = String(body.username ?? '').trim().slice(0, 20);
	const timeMs = Number(body.timeMs);

	if (!username) throw error(400, 'Name required');
	// Placeholder bounds: tune the minimum to your fastest possible lap.
	if (!Number.isInteger(timeMs) || timeMs < 1000 || timeMs > 3_600_000) {
		throw error(400, 'Invalid time');
	}

	// TEMPORARY identity: replace with the Discord user ID once sign-in is added.
	const userId = username.toLowerCase();

	await db
		.prepare(
			`INSERT INTO scores (user_id, username, day, time_ms)
			 VALUES (?1, ?2, ?3, ?4)
			 ON CONFLICT(user_id, day) DO UPDATE
			   SET time_ms = excluded.time_ms, username = excluded.username
			   WHERE excluded.time_ms < scores.time_ms`
		)
		.bind(userId, username, today(), timeMs)
		.run();

	return json({ ok: true });
};

// Today's top 50.
export const GET: RequestHandler = async ({ platform }) => {
	const db = platform?.env?.DB;
	if (!db) throw error(500, 'Database not available');

	const { results } = await db
		.prepare(
			`SELECT username, time_ms AS timeMs FROM scores
			 WHERE day = ?1 ORDER BY time_ms ASC LIMIT 50`
		)
		.bind(today())
		.all();

	return json(results);
};