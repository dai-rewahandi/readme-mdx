<script lang="ts">
	import { onMount } from 'svelte';

	onMount(async () => {
		const gsapModule = await import('gsap');
		const gsap = gsapModule.default;
		const { SplitText } = await import('gsap/SplitText');
		gsap.registerPlugin(SplitText);

		gsap.from('.detail > *', {
			opacity: 0,
			y: 100,
			stagger: 0.2,
			ease: 'power2.inOut'
		});
	});

	let { data } = $props();
	const formatedList = [...data.repo].sort(
		(a, b) => new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime()
	);
</script>

<section class="detail grow">
<h2>Publik Repo</h2>
	<ul class="grid list-none grid-cols-1 gap-2 md:grid-cols-4">
		{#each formatedList as list}
			<li
				class="flex list-none items-center justify-center rounded-md border border-gray-100 bg-gray-50 p-4 text-center font-semibold text-gray-400 hover:bg-gray-100 hover:text-gray-700"
			>
				<a href={list.html_url} class="no-underline">
					{list.name}
				</a>
			</li>
		{/each}
	</ul>
</section>
