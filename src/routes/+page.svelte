<script lang="ts">
	import cocowhal from '#lib/assets/cocowhal_cropped.png';
	import Timeline from '#lib/components/Timeline.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>orahem</title>
	<meta name="description" content="Personal website and blog of Mattias Orahem" />
</svelte:head>

<section class="flex min-h-80 items-center md:min-h-112">
	<div class="site-shell w-full py-3 sm:py-4">
		<div class="grid items-center gap-8 md:grid-cols-[1fr_auto]">
			<div class="min-w-0">
				<h1 class="text-4xl leading-none font-bold sm:text-5xl xl:text-7xl">orahem.com</h1>
				<p class="mt-4 text-xl font-bold md:text-2xl">Mattias Mats Mathew Matte Orahem</p>
				<p class="mt-2 text-base md:text-lg">
					Computer Engineering @ KTH Royal Institute of Technology
				</p>
			</div>
			<img
				src={cocowhal}
				alt="the cocowhal"
				width="646"
				height="649"
				class="h-auto w-48 justify-self-end md:w-64 xl:w-80"
			/>
		</div>
	</div>
</section>

{#if data.blogs.length}
	<section class="site-shell py-8" aria-label="Blog posts">
		<Timeline blogs={data.blogs} />
	</section>
{/if}

<section class="site-shell flex flex-col gap-3 pb-8 md:text-center">
	<h2 class="text-2xl font-bold md:text-3xl">this website was made with</h2>
	<p>TypeScript, SvelteKit, pnpm</p>
	<p>Photoshop, Inkscape, Aseprite</p>
	<p>Good music, Lots of coffee</p>
</section>
