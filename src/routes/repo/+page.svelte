<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { onMount } from 'svelte';

	onMount(async () => {
		const gsapModule = await import('gsap');
		const gsap = gsapModule.default;

		gsap.from('.detail > *', {
			opacity: 0,
			y: 100,
			stagger: 0.2,
			ease: 'power2.inOut'
		});
	});

	let { data } = $props();
	const formatedList = $derived(
		[...data.repo].sort(
			(a, b) => new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime()
		)
	);
</script>

<Seo
	title="Repositori Publik — Dai Rewahandi"
	description="Daftar repositori publik GitHub milik Dai Rewahandi seputar pengembangan web, tools, dan eksperimen perangkat lunak."
/>

<section class="detail grow">
	<h1 class="mb-4">Repositori Publik</h1>
	{#if data.error}
		<p class="text-gray-500">{data.error}</p>
	{:else if formatedList.length === 0}
		<p class="text-gray-500">Belum ada repositori publik yang dapat ditampilkan.</p>
	{:else}
		<ul class="grid list-none grid-cols-1 gap-2 pl-0 md:grid-cols-4">
			{#each formatedList as list (list.html_url)}
				<li
					class="flex list-none items-center justify-center rounded-md border border-gray-100 bg-gray-50 p-4 text-center font-semibold text-gray-500 hover:bg-gray-100 hover:text-gray-700"
				>
					<a href={list.html_url} class="no-underline">
						{list.name}
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</section>
