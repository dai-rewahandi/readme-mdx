<script lang="ts">
	import { onMount } from 'svelte';

	onMount(async () => {
		const gsapModule = await import('gsap');
        const { ScrambleTextPlugin } = await import('gsap/ScrambleTextPlugin');


		const gsap = gsapModule.default;
		const { SplitText } = await import('gsap/SplitText');
		gsap.registerPlugin(SplitText, ScrambleTextPlugin);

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

<section class="detail flex flex-col grow items-center justify-center">
    <i class="">Kontak Saya</i>
	<a href="mailto:dairewahandi@gmail.com" class="email text-2xl md:text-3xl font-bold text-gray-600"
		>▓▒░█▓▒░█▓▒░█▓▒</a
	>
</section>
