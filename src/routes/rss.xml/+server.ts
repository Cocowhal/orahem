import { blogs } from '#lib/blogs.ts';

export const prerender = true;

const SITE = 'https://orahem.com';
const esc = (s = '') => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
	const items = blogs
		.slice(0, 20)
		.map(
			(p) => `
            <item>
                <title>${esc(p.title)}</title>
                <link>${SITE}/blog/${p.slug}</link>
                <guid isPermaLink="true">${SITE}/blog/${p.slug}</guid>
                <pubDate>${new Date(p.date).toUTCString()}</pubDate>
                <description>${esc(p.description)}</description>
            </item>`
		)
		.join('');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
        <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
            <channel>
            <title>orahem.com</title>
            <link>${SITE}/</link>
            <description>Blog posts by Mattias Mats Mathew Matte Orahem</description>
            <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>
            ${items}
            </channel>
        </rss>`;

	return new Response(xml.trim(), {
		headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' }
	});
}
