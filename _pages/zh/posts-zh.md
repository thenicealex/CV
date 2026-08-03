---
layout: archive
title: "博客文章"
permalink: /zh/posts/
author_profile: true
lang: zh
lang_alt: /year-archive/
---

{% include base_path %}

*此栏目目前为模板示例文章，正式博文将陆续发布。*

{% capture written_year %}'None'{% endcapture %}
{% for post in site.posts %}
  {% capture year %}{{ post.date | date: '%Y' }}{% endcapture %}
  {% if year != written_year %}
    <h2 id="{{ year | slugify }}" class="archive__subtitle">{{ year }}年</h2>
    {% capture written_year %}{{ year }}{% endcapture %}
  {% endif %}
  {% include archive-single.html %}
{% endfor %}
