import { blogs } from '#lib/blogs.ts';

export const prerender = true;
export const load = () => ({ blogs });
