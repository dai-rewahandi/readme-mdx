<script lang="ts">
	import Footer from './sections/footer/+page.svelte';
	import Header from './sections/header/+page.svelte';
	import './layout.css';
	let { children } = $props();
</script>

<svelte:head>
	<title>dai_rewahandi</title>
	<meta
		name="description"
		content="Dai Rewahandi is an Indonesian photographer, accountant, full-stack web developer ,and firearms and military enthusiast with interests in visual storytelling, technology, and military history."
	/>

	<link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
	<link rel="apple-touch-icon" sizes="180x180" href="/favicon.png" />1

	<meta
		property="og:title"
		content="Dai Rewahandi — Photographer, Web Developer · Military & Firearms Enthusiast"
	/>
	<meta property="og:image" content="https://me.dairewahandi.or.id/cover.jpeg" />
	<meta property="og:url" content="https://me.dairewahandi.or.id" />
	<meta property="og:type" content="website" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta
		name="twitter:title"
		content="Dai Rewahandi — Photographer, Web Developer · Military & Firearms Enthusiast"
	/>
	<meta
		name="twitter:description"
		content="Dai Rewahandi is an Indonesian photographer, accountant, full-stack web developer ,and firearms and military enthusiast with interests in visual storytelling, technology, and military history."
	/>
	<meta name="twitter:image" content="https://me.dairewahandi.or.id/cover.jpeg" />

	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" />
	<link
		href="https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,100..900;1,100..900&display=swap"
		rel="stylesheet"
	/>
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
