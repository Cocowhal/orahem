import { error } from '@sveltejs/kit';
import { blogs } from '#lib/blogs.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const prerender = true;
export const entries: EntryGenerator = () => blogs.map(({ slug }) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const blog = blogs.find((blog) => blog.slug === params.slug);
	if (!blog) error(404, 'Blog not found');
	return { blog };
};
