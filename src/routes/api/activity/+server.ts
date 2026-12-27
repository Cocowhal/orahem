import { DISCORD_USER_ID } from '$app/env/private';
import type { Activity } from '#lib/activity.ts';
import type { RequestHandler } from './$types';
import { error } from '@sveltejs/kit';

type Lanyard = { data: { activities: Activity[] } };

export const GET: RequestHandler = async ({ fetch }) => {
	const res = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`);
	if (!res.ok) error(502, 'Lanyard unavailable');

	const { data } = (await res.json()) as Lanyard;
	const coding = data.activities.find((a) => a.type === 0 && a.name === 'Visual Studio Code');
	const listening = data.activities.find((a) => a.type === 2);

	return Response.json(coding || listening ? { coding, listening } : null);
};
