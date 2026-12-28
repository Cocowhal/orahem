<script lang="ts">
	import './layout.css';
	import faviconDarkBrown from '#lib/assets/cocohorn/cocohorn-dark-brown.svg';
	import faviconLightBrown from '#lib/assets/cocohorn/cocohorn-light-brown.svg';
	import Header from '#lib/components/Header.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={faviconDarkBrown} media="(prefers-color-scheme: light)" />
	<link rel="icon" href={faviconLightBrown} media="(prefers-color-scheme: dark)" />
	<link rel="alternate" type="application/rss+xml" title="orahem.com" href="/rss.xml" />
</svelte:head>

<div class="flex min-h-screen flex-col">
	<Header />

	<main class="flex-1">
		{@render children()}
	</main>

	<footer class="p-4 text-center">
		<p>© {new Date().getFullYear()} Mattias Orahem</p>
	</footer>
</div>
