import { getCollection } from 'astro:content';

/** Published blog posts, newest first. */
export async function getPosts() {
	return (await getCollection('blog', (p) => !p.data.draft)).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const formatDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

// "Photo position" chosen in Pages CMS: which part of the cover photo stays in view when it's cropped,
// or "whole" to show the entire photo without cropping.
const FOCUS_Y = { top: '0%', upper: '25%', centre: '50%', lower: '75%', bottom: '100%' } as const;
export function coverStyle(focus?: string): string | undefined {
	if (focus === 'whole') return 'object-fit: contain';
	const y = FOCUS_Y[focus as keyof typeof FOCUS_Y];
	return y ? `object-position: 50% ${y}` : undefined;
}
