/** @type {import("prettier").Config} */
const config = {
	useTabs: true,
	singleQuote: true,
	trailingComma: 'none',
	printWidth: 100,
	plugins: ['prettier-plugin-svelte', '@mdsvex/prettier-plugin', 'prettier-plugin-tailwindcss'],
	overrides: [
		{ files: '*.svelte', options: { parser: 'svelte' } },
		// Posts are mdsvex: *text* is strong there, and the Markdown parser would make it emphasis
		{ files: 'src/blogs/**/*.md', options: { parser: 'mdsvex' } }
	],
	tailwindStylesheet: './src/routes/layout.css'
};

export default config;
