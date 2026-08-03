---
layout: archive
title: "使用指南"
permalink: /zh/markdown/
author_profile: true
lang: zh
lang_alt: /markdown/
---

{% include base_path %}

本网站基于 **Academic Pages**（Jekyll 学术个人网站模板）构建，托管于 GitHub Pages。以下为常用文件位置与编辑方式。

## 关键文件位置

* 站点全局配置：`_config.yml`
* 顶部导航栏配置：`_data/navigation.yml`
* 独立页面：`_pages/`
* 集合内容（.md 或 .html 文件）：
  * `_publications/` —— 论文
  * `_portfolio/` —— 作品集
  * `_posts/` —— 博客文章
  * `_teaching/` —— 教学
  * `_talks/` —— 演讲
* 文件上传（PDF 等）：`files/` 目录，可通过 `https://www.bitw.top/files/文件名` 访问

## 页面说明

* 英文与中文页面通过页面右上角的 **中文 / English** 按钮互相切换（每页一一对应）。
* 导航栏末尾的「中文」入口指向中文首页 `/zh/`。
* 每页 front matter 中的 `lang_alt` 字段定义了对应语言版本的地址。

## 本地预览

```bash
bundle install
jekyll serve -l -H localhost
```

然后访问 `http://localhost:4000`。修改后会自动重建。

## 更多信息

* [Academic Pages 项目主页](https://academicpages.github.io/)
* 英文版 [Markdown 指南](/markdown/)
