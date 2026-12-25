import { dev } from '$app/env';
import type { PluginData } from 'mdsvex';

export interface Blog {
	slug: string;
	title: string;
	description: string;
	date: string;
	tags: string[];
	draft: boolean;
	minutes: number;
}

type DataModule = { metadata?: Record<string, unknown>; plugin_data?: PluginData };

const modules = import.meta.glob<DataModule>('/src/blogs/*/blog.md', {
	query: '?data',
	eager: true
});

function isStringArray(value: unknown): value is string[] {
	return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function toBlog(path: string, { metadata = {}, plugin_data }: DataModule): Blog {
	const { title, description, date, tags = [], draft } = metadata;

	if (typeof title !== 'string') {
		throw new Error(`${path}: title must be text`);
	}
	if (typeof description !== 'string') {
		throw new Error(`${path}: description must be text`);
	}
	if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
		throw new Error(`${path}: date must be in YYYY-MM-DD format`);
	}
	if (!isStringArray(tags)) {
		throw new Error(`${path}: tags must be a list of text`);
	}

	return {
		slug: path.split('/').at(-2)!,
		title,
		description,
		date,
		tags,
		draft: draft === true,
		minutes: plugin_data?.page?.minutes ?? 0
	};
}

export const blogs: Blog[] = Object.entries(modules)
	.map(([path, mod]) => toBlog(path, mod))
	.filter((blog) => dev || !blog.draft)
	.sort((a, b) => b.date.localeCompare(a.date));
