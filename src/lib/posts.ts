import type { CollectionEntry } from 'astro:content';

type BlogPost = CollectionEntry<'blog'>;

/**
 * 全站统一的文章排序：发布时间倒序（最新的在最前）。
 * 同一天发布的文章再按 slug 倒序作为兜底，保证排序结果确定、可复现，
 * 不会因为文件系统返回顺序不同而出现次序抖动。
 * 首页、文章列表、RSS 都必须走这里，不要各自再写 sort。
 */
export function sortPostsDesc(posts: BlogPost[]): BlogPost[] {
	return [...posts].sort((a, b) => {
		const byDate = b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
		if (byDate !== 0) return byDate;
		// 同日：slug 倒序（id 即不含扩展名的文件名）
		return a.id < b.id ? 1 : a.id > b.id ? -1 : 0;
	});
}
