import type { ImageMetadata } from 'astro';
import gift from '../assets/photos/第一件礼物.jpg';
import gongqing from '../assets/photos/共青那一角.jpg';

export interface Photo {
	image: ImageMetadata;
	/** 拍摄日期，格式 YYYY-MM-DD */
	date: string;
	title: string;
	description?: string;
}

/**
 * 相册照片配置。
 * 新增照片：把图片放进 src/assets/photos/，在这里 import 并加一项即可。
 * date 请填写实际拍摄日期（最小到日），列表会按日期倒序展示。
 */
export const photos: Photo[] = [
	{
		image: gift,
		date: '2026-09-25',
		title: '第一件礼物',
		description: '第一件礼物',
	},
	{
		image: gongqing,
		date: '2026-10-30',
		title: '共青那一角',
		description: '坐着摇椅慢慢摇',
	},
];
