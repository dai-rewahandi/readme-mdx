<script lang="ts">
	import { page } from '$app/state';
	import {
		DEFAULT_DESCRIPTION,
		DEFAULT_OG_IMAGE,
		DEFAULT_OG_IMAGE_ALT,
		DEFAULT_OG_IMAGE_HEIGHT,
		DEFAULT_OG_IMAGE_WIDTH,
		DEFAULT_TITLE,
		SITE_NAME,
		SITE_URL
	} from '$lib/seo';

	interface Props {
		title?: string;
		description?: string;
		image?: string;
		imageAlt?: string;
		type?: 'website' | 'profile' | 'article';
	}

	let {
		title = DEFAULT_TITLE,
		description = DEFAULT_DESCRIPTION,
		image = DEFAULT_OG_IMAGE,
		imageAlt = DEFAULT_OG_IMAGE_ALT,
		type = 'website'
	}: Props = $props();

	const canonicalUrl = $derived.by(() => {
		const path = page.url.pathname === '/' ? '' : page.url.pathname.replace(/\/+$/, '');
		return `${SITE_URL}${path}`;
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonicalUrl} />

	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content="id_ID" />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={image} />
	<meta property="og:image:alt" content={imageAlt} />
	<meta property="og:image:width" content={DEFAULT_OG_IMAGE_WIDTH} />
	<meta property="og:image:height" content={DEFAULT_OG_IMAGE_HEIGHT} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:image:alt" content={imageAlt} />
</svelte:head>
