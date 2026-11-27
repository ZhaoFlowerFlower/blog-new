import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { BASE_PATH } from '../utils/paths';

export async function GET(context) {
	const posts = await getCollection('blog');
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: new URL(BASE_PATH, context.site),
		items: posts.map((post) => ({
			...post.data,
			link: `${BASE_PATH}blog/${post.id}/`,
		})),
	});
}
