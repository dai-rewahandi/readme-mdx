<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { onMount } from 'svelte';

	onMount(async () => {
		const gsapModule = await import('gsap');
		const { ScrambleTextPlugin } = await import('gsap/ScrambleTextPlugin');

		const gsap = gsapModule.default;
		gsap.registerPlugin(ScrambleTextPlugin);

		gsap.from('.detail > *', {
			opacity: 0,
			y: 100,
			stagger: 0.2,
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

<h1 class="sr-only">Dai Rewahandi</h1>
<section class="detail flex grow flex-col items-center justify-center">
	<i class="">Kontak Saya</i>
	<a
		href="mailto:dairewahandi@gmail.com"
		class="email text-2xl font-bold text-gray-600 md:text-3xl">dairewahandi@gmail.com</a
	>
</section>
