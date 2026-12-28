import { anchors } from '@mdsvex/plugin-anchors';
import { callouts } from '@mdsvex/plugin-callouts';
import { code_blocks } from '@mdsvex/plugin-code-blocks';
import { external_links } from '@mdsvex/plugin-external-links';
import { figures } from '@mdsvex/plugin-figures';
import { numbering } from '@mdsvex/plugin-numbering';
import { page_data } from '@mdsvex/plugin-page-data';
import { toc } from '@mdsvex/plugin-toc';
import adapter from '@sveltejs/adapter-cloudflare';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { svelteDevtools } from '@sveltejs/vite-devtools-svelte';
import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		svelteDevtools(),
		enhancedImages(),
		mdsvex({
			extensions: ['.md'],
			heading_ids: true,
			unwrap_images: true,
			plugins: [
				callouts(),
				code_blocks(),
				figures(),
				numbering({ number_sections: true }),
				anchors(),
				toc(),
				external_links(),
				page_data()
			]
		}),
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter(),
			paths: { origin: 'https://orahem.com' }
		})
	],
	devtools: { apply: 'serve', clientAuth: true }
});
