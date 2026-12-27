<script lang="ts">
	import { resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import { onMount } from 'svelte';

	onMount(async () => {
		const gsapModule = await import('gsap');
		const { ScrambleTextPlugin } = await import('gsap/ScrambleTextPlugin');

		const gsap = gsapModule.default;
		gsap.registerPlugin(ScrambleTextPlugin);

		gsap.from('.detail > *', {
			opacity: 0,
			y: 40,
			stagger: 0.15,
			ease: 'power2.inOut'
		});

		gsap.to('.email', {
			duration: 1.5,
			scrambleText: {
				text: 'dairewahandi@gmail.com',
				chars: '▓▒░█▓▒░█▓▒░█▓▒',
				revealDelay: 0.2,
				speed: 0.5
			},
			ease: 'none'
		});
	});
</script>

<Seo />

<section class="detail flex grow flex-col items-center justify-center text-center">
	<h1>Dai Rewahandi</h1>
	<p class="max-w-xl text-gray-500">
		Fotografer, akuntan, full-stack web developer, serta peminat senjata api dan sejarah militer
		asal Indonesia.
	</p>
	<p class="mt-4 text-sm text-gray-500 italic">Kontak Saya</p>
	<a
		href="mailto:dairewahandi@gmail.com"
		class="email text-2xl font-bold text-gray-600 md:text-3xl"
	>
		dairewahandi@gmail.com
	</a>
	<nav aria-label="Navigasi utama" class="mt-8 flex flex-wrap justify-center gap-4 text-sm">
		<a href={resolve('/about-me')} class="underline underline-offset-4 hover:text-black">Tentang</a>
		<a href={resolve('/repo')} class="underline underline-offset-4 hover:text-black"
			>Repositori Publik</a
		>
		<a href={resolve('/contact')} class="underline underline-offset-4 hover:text-black">Kontak</a>
	</nav>
</section>
