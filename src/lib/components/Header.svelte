<script lang="ts">
	import { resolve } from '$app/paths';
	import logoDarkBrown from '#lib/assets/cocohorn/cocohorn-dark-brown.svg';
	import logoLightBrown from '#lib/assets/cocohorn/cocohorn-light-brown.svg';
	import logoGitHub from '#lib/assets/socials/GitHub_Invertocat_Black.svg';
	import logoLinkedIn from '#lib/assets/socials/LinkedIn_InBug_Black.png';

	const socials = [
		{ name: 'GitHub', href: 'https://github.com/cocowhal', logo: logoGitHub },
		{ name: 'LinkedIn', href: 'https://se.linkedin.com/in/mattias-orahem', logo: logoLinkedIn }
	];

	// The SVGs have empty space around the horn
	const logoClass = '-mx-1.5 -my-1 h-9 w-auto md:-mx-2 md:-my-1.5';

	function toggleTheme() {
		const root = document.documentElement;
		const current =
			root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
		const next = current === 'dark' ? 'light' : 'dark';

		root.dataset.theme = next;
		localStorage.setItem('theme', next);
	}
</script>

<header class="pt-3 md:min-h-16.25">
	<nav class="site-shell flex items-center justify-between gap-4 py-2 md:py-2.5">
		<a
			class="flex shrink-0 items-center gap-2 text-xl leading-none md:text-2xl"
			href={resolve('/')}
		>
			<img src={logoDarkBrown} alt="" class={[logoClass, 'dark:hidden']} />
			<img src={logoLightBrown} alt="" class={[logoClass, 'hidden dark:block']} />
			orahem.com
		</a>
		<div class="flex items-center gap-2 sm:gap-4">
			{#each socials as { name, href, logo } (name)}
				<a
					{href}
					class="size-5 bg-current mask-contain mask-center mask-no-repeat transition-opacity hover:opacity-70"
					style:mask-image={`url("${logo}")`}
					aria-label={name}
				></a>
			{/each}
			<button
				type="button"
				class="cursor-pointer text-sm hover:underline sm:text-base"
				onclick={toggleTheme}
			>
				<span class="dark:hidden">dark mode</span>
				<span class="hidden dark:inline">light mode</span>
			</button>
		</div>
	</nav>
</header>
