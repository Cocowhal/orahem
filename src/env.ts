import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({ DISCORD_USER_ID: { static: true } });
