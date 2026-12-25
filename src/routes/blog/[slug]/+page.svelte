<script lang="ts">
	import '@fontsource-variable/source-serif-4/opsz.css';
	import '@fontsource-variable/source-serif-4/opsz-italic.css';
	import 'temml/dist/Temml-Local.css';
	import './blog.css';
	import Toc from '@mdsvex/plugin-toc/Toc.svelte';
	import { formatDate } from '#lib/date.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>orahem | {data.blog.title}</title>
	<meta name="description" content={data.blog.description} />
</svelte:head>

<article class="paper site-shell py-10 md:py-16">
	<header class="mx-auto mb-10 max-w-3xl text-center">
		<time datetime={data.blog.date}>{formatDate(data.blog.date)}</time>
		<h1 class="mt-3 text-4xl wrap-break-word md:text-6xl">{data.blog.title}</h1>
	</header>

	<div class="mx-auto prose prose-lg md:text-justify md:hyphens-auto">
		<Toc headings={data.headings} aria-label="Contents" />
		<data.Content />
	</div>
</article>
