<script lang="ts">
	import Icon from '@iconify/svelte';
	import { onMount } from 'svelte';
	import eye from '$lib/assets/icons8-eye.gif';

	onMount(async () => {
		const gsapModule = await import('gsap');
		const gsap = gsapModule.default;

		const { ScrambleTextPlugin } = await import('gsap/ScrambleTextPlugin');
		gsap.registerPlugin(ScrambleTextPlugin);

		const tl = gsap.timeline({
			id: 'title-animation',
			defaults: {
				ease: 'power2.inOut',
				duration: 2
			}
		});
		tl.to('#title', {
			scrambleText: {
				text: 'Dai Rewahandi',
				chars: 'abcdefghijklmnopqrstuvwxyz1234567890@#$%^&*()_=+-,./?`~'
			}
		});
	});
</script>

<nav class="flex h-32 items-center justify-between">
	<div class="flex items-center gap-2">
		<img src={eye} alt="" aria-hidden="true" class="h-5 w-5" /><a href="/" class="">
			<span id="title" class="flex"> Dai Rewahandi </span></a
		>
	</div>
	<div
		class="flex gap-2 [&>a]:cursor-pointer [&>a]:rounded-full [&>a]:p-1 [&>a]:transition-transform [&>a]:duration-100 [&>a]:hover:scale-120 [&>a]:hover:bg-gray-200"
	>
		<a href="https://instagram.com/dai.rewahandi" aria-label="Instagram">
			<Icon icon="line-md:instagram" />
		</a>
		<a href="https://facebook.com/dai.rewahandi" aria-label="Facebook">
			<Icon icon="line-md:facebook" />
		</a>
		<a href="https://github.com/dai-rewahandi" aria-label="GitHub">
			<Icon icon="line-md:github" />
		</a>
		<a href="https://twitter.com/dai_rewahandi" aria-label="Twitter">
			<Icon icon="line-md:twitter-x" />
		</a>
		<a href="https://reddit.com/u/dai_rewahandi" aria-label="Reddit">
			<Icon icon="line-md:reddit" />
		</a>
	</div>
</nav>
