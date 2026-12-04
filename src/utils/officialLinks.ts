/**
 * MusicFree 与作者的官方地址：全部是编译期常量，不来自用户输入或插件
 * 「关于」页与其浮层共用，故落在叶子层而非页面私有
 *
 * 注意：本项目（dyr1980/MusicFree）只替换「项目本身」的地址；
 * B 站 / 小红书 / QQ 频道属于原作者（猫头猫）的个人渠道，按 AGPL 与署名惯例保留。
 */
export const officialLinks = {
    /** 官方网站：下载、使用说明、插件开发、常见问题（现在指向本仓库的 Release 页） */
    website: 'https://github.com/dyr1980/MusicFree/releases',
    /** 代码仓库首页 */
    repository: 'https://github.com/dyr1980/MusicFree',
    /** Issue 区：报问题的去处 */
    issues: 'https://github.com/dyr1980/MusicFree/issues',
    /** 开源协议全文（以仓库副本为准） */
    license: 'https://github.com/dyr1980/MusicFree/blob/master/LICENSE',
    /** 作者的 B 站主页 */
    bilibili: 'https://github.com/dyr1980/MusicFree',
    /** 作者的小红书主页 */
    xiaohongshu:
        'https://github.com/dyr1980/MusicFree',
    /** QQ 频道：只在「开发者的话」原文里作为内联链接出现 */
    qqChannel:
        'https://github.com/dyr1980/MusicFree',
} as const;
