import { SITE_URL } from '$lib/seo';
import type { RequestHandler } from './$types';

const pages = ['/', '/about-me', '/repo', '/contact'];

export const prerender = true;

export const GET: RequestHandler = () => {
	const urls = pages
		.map((path) => {
			const loc = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
			return `\t<url>\n\t\t<loc>${loc}</loc>\n\t</url>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
