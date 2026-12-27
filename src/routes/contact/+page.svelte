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
</script>

<div class="detail flex grow flex-col justify-center">
	<h2>Kontak</h2>
	<p>
		Untuk informasi lebih lanjut atau jika Anda ingin berkolaborasi, jangan ragu untuk menghubungi
		saya melalui:
	</p>

	<ul>
		<li>
			Instagram: <a href="https://instagram.com/dai.rewahandi"
				>https://instagram.com/dai_rewahandi</a
			>
		</li>
		<li>
			Twitter: <a href="https://twitter.com/dai_rewahandi">https://twitter.com/dai_rewahandi</a>
		</li>
		<li>GitHub: <a href="https://github.com/dai-rewahandi">https://github.com/dai-rewahandi</a></li>
		<li>
			Facebook: <a href="https://facebook.com/dai.rewahandi">https://facebook.com/dai_rewahandi</a>
		</li>
		<li>
			Reddit: <a href="https://reddit.com/u/dai_rewahandi">https://reddit.com/u/dai_rewahandi</a>
		</li>

		<li>Email: <a href="mailto:dairewahandi@gmail.com">dairewahandi@gmail.com</a></li>
	</ul>
</div>
