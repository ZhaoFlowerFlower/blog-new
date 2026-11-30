/**
 * 相册照片信息配置（可选）。
 * 键为图片文件名（不含扩展名），相册会自动扫描 src/assets/photos/ 下的所有图片。
 *
 * 新增照片有两种方式：
 * 1. 命名为 `2026-12-01-标题@说明.jpg` 放进目录，日期、标题、说明全部自动识别，无需改这里；
 * 2. 用普通文件名，在这里加一行配置日期与说明即可。
 */
export interface PhotoMeta {
	/** 拍摄日期，格式 YYYY-MM-DD；不填则尝试从文件名前缀解析 */
	date?: string;
	/** 卡片标题；不填则用文件名 */
	title?: string;
	/** 一句话说明 */
	description?: string;
}

export const photoMeta: Record<string, PhotoMeta> = {
	'第一件礼物': { date: '2026-09-25', description: '长耳兔' },
	'共青那一角': { date: '2026-10-30', description: '坐着摇椅慢慢摇' },
	'2026年文文生日礼物': { date: '2026-11-30', description: '七七赠' },
};
