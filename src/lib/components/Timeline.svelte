<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Blog } from '#lib/blogs.ts';
	import { formatDate } from '#lib/date.ts';

	let { blogs }: { blogs: Blog[] } = $props();
</script>

<div class="relative">
	<!-- spine -->
	<div class="absolute top-3 bottom-0 left-2 w-px -translate-x-1/2 bg-current md:left-1/2"></div>

	<ol>
		{#each blogs as blog (blog.slug)}
			<li class="group relative pb-16 pl-10 md:grid md:grid-cols-2 md:pl-0">
				<!-- dot -->
				<div
					class="absolute top-3 left-2 size-3 -translate-1/2 rounded-full bg-current md:left-1/2"
				></div>
				<!-- branch from the spine to the post -->
				<div
					class="absolute top-3 left-2 h-px w-6 -translate-y-1/2 bg-current md:w-10 md:group-odd:right-1/2 md:group-odd:left-auto md:group-even:left-1/2"
				></div>

				<article
					class="min-w-0 md:group-odd:pr-14 md:group-odd:text-right md:group-even:col-start-2 md:group-even:pl-14"
				>
					<p class="text-sm leading-6">
						<time datetime={blog.date}>{formatDate(blog.date)}</time>
						· {blog.minutes} min read
					</p>
					<h2 class="mt-2 text-2xl font-bold text-balance wrap-break-word md:text-3xl">
						<a class="hover:underline" href={resolve('/blog/[slug]', { slug: blog.slug })}>
							{blog.title}
						</a>
					</h2>
					<p class="mt-3 text-balance">{blog.description}</p>
				</article>
			</li>
		{/each}
	</ol>
</div>
