<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import Header from '$lib/components/Header.svelte';
	import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '$lib/seo';
	import './layout.css';
	let { children } = $props();

	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				name: SITE_NAME,
				url: SITE_URL,
				inLanguage: 'id-ID',
				description: DEFAULT_DESCRIPTION
			},
			{
				'@type': 'Person',
				name: SITE_NAME,
				url: SITE_URL,
				image: DEFAULT_OG_IMAGE,
				email: 'mailto:dairewahandi@gmail.com',
				jobTitle: 'Photographer, Full-Stack Web Developer & Accountant',
				nationality: {
					'@type': 'Country',
					name: 'Indonesia'
				},
				sameAs: [
					'https://github.com/dai-rewahandi',
					'https://instagram.com/dai.rewahandi',
					'https://instagram.com/de_fotograph',
					'https://twitter.com/dai_rewahandi',
					'https://facebook.com/dai.rewahandi',
					'https://reddit.com/u/dai_rewahandi'
				]
			}
		]
	}).replace(/</g, '\\u003c');
</script>

<svelte:head>
	<meta name="theme-color" content="#ffffff" />
	<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
	<link rel="icon" type="image/png" sizes="192x192" href="/favicon.png" />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,100..900;1,100..900&display=swap"
		rel="stylesheet"
	/>

	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static JSON-LD with '<' escaped -->
	{@html `<script type="application/ld+json">${jsonLd}${'</' + 'script>'}`}
</svelte:head>

<main class="mx-auto flex min-h-dvh w-[80%] max-w-255 flex-col text-gray-700">
	<Header />
	{@render children()}
	<Footer />
</main>

<style>
	:global(html),
	:global(body) {
		font-family: 'Raleway', sans-serif;
		font-weight: 400;
		font-style: normal;
	}
</style>
