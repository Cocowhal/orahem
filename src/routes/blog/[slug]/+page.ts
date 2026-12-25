import type { Component } from 'svelte';
import type { PluginData } from 'mdsvex';
import type { PageLoad } from './$types';

type BlogModule = { default: Component; plugin_data?: PluginData };
const modules = import.meta.glob<BlogModule>('/src/blogs/*/blog.md');

export const load: PageLoad = async ({ params, data }) => {
	const mod = await modules[`/src/blogs/${params.slug}/blog.md`]();
	return { ...data, Content: mod.default, headings: mod.plugin_data?.toc?.headings };
};
