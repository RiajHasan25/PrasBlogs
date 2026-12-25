---
title: "Semantic HTML: ওয়েবসাইটের সঠিক Structure কেন জরুরি"
description: "header, nav, main, article, heading এবং form label সঠিকভাবে ব্যবহার করে accessible ও maintainable interface তৈরি করার বাংলা আলোচনা।"
pubDate: 2026-08-08
author: "Riaj Hasan Pranto"
category: "Frontend"
tags: [HTML, বাংলা, Accessibility, SEO]
featured: false
cover: "/images/semantic-html.svg"
coverAlt: "একটি structured web page-এর illustration"
lang: "bn"
---

HTML শুধু browser-এ text এবং image দেখানোর language নয়; এটি content-এর structure এবং meaning-ও প্রকাশ করে। Semantic HTML ব্যবহার করলে browser, search engine এবং assistive technology page-এর বিভিন্ন অংশের উদ্দেশ্য বুঝতে পারে।

## div সব জায়গায় ব্যবহার করবেন না

`div` একটি generic container। Layout সাজাতে এটি উপকারী, কিন্তু navigation-এর জন্য `nav`, primary content-এর জন্য `main`, standalone content-এর জন্য `article` এবং footer information-এর জন্য `footer` ব্যবহার করা ভালো।

## Heading hierarchy ঠিক রাখুন

একটি page-এর প্রধান topic বোঝাতে `h1` ব্যবহার করুন। তার অধীনে বড় section-এর জন্য `h2`, এবং nested subsection-এর জন্য `h3` ব্যবহার করুন। শুধু text বড় দেখানোর জন্য heading level নির্বাচন করবেন না; design-এর জন্য CSS ব্যবহার করুন।

## Button এবং Link-এর পার্থক্য

কোনো destination-এ যাওয়ার জন্য anchor (`a`) ব্যবহার করুন। কোনো action সম্পাদনের জন্য button ব্যবহার করুন। `div`-এ click handler যোগ করলে keyboard interaction এবং screen reader-এর expected semantics নিজে থেকে পাওয়া যায় না।

## Form label যুক্ত করুন

প্রতিটি input-এর সঙ্গে visible label যুক্ত থাকা উচিত। label-এর `for` এবং input-এর `id` একই হলে সম্পর্কটি programmatically বোঝা যায়। Placeholder কখনো label-এর বিকল্প নয়।

Semantic HTML accessibility-এর পাশাপাশি code readability, testing এবং maintainability উন্নত করে। তাই শুরু থেকেই সঠিক element বেছে নেওয়া ভালো; পরে ARIA দিয়ে ভুল structure ঢাকার চেষ্টা করবেন না।
