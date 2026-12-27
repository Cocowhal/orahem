<script lang="ts">
	import { getActivity, type Activities } from '#lib/activity.ts';
	import cocoidle from '#lib/assets/activity/cocoidle.svg';
	import cococoding from '#lib/assets/activity/cococoding.svg';
	import cocomusic from '#lib/assets/activity/cocomusic.svg';

	let activity = $state<Activities>();
	let open = $state<string>();

	async function update() {
		activity = await getActivity().catch(() => undefined);
	}

	$effect(() => {
		void update();
		const timer = setInterval(() => void update(), 30_000);
		return () => clearInterval(timer);
	});
</script>

<svelte:window onpointerdown={() => (open = undefined)} />

{#snippet item(icon: string, name: string, details?: string, state?: string)}
	<div class="group relative shrink-0">
		<button type="button" class="block cursor-pointer" onclick={() => (open = name)}>
			<img src={icon} alt={name} class="h-7 w-auto sm:h-9" />
		</button>
		<div
			role="tooltip"
			class={[
				'pointer-events-none absolute top-full left-1/2 z-10 mt-2 w-max max-w-48 -translate-x-1/2 rounded-lg border border-(--rule) bg-(--background) px-3 py-2 text-sm shadow-lg transition-all',
				open === name
					? 'visible opacity-100'
					: 'invisible opacity-0 group-hover:visible group-hover:opacity-100'
			]}
		>
			<p class="font-bold">{name}</p>
			{#if details}<p>{details}</p>{/if}
			{#if state}<p>{state}</p>{/if}
		</div>
	</div>
{/snippet}

<div class="flex shrink-0 items-center gap-2">
	{#if activity}
		{const { coding, listening } = $derived(activity)}
		{#if coding}{@render item(cococoding, coding.name, coding.details, coding.state)}{/if}
		{#if listening}{@render item(
				cocomusic,
				listening.name,
				listening.details,
				listening.state
			)}{/if}
	{:else}
		{@render item(cocoidle, 'Not doing anything right now')}
	{/if}
</div>
