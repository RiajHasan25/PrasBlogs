---
title: "MongoDB Index কীভাবে Query দ্রুত করে এবং কখন Index ক্ষতি করতে পারে?"
description: "MongoDB index, compound index, ESR guideline, explain() এবং অতিরিক্ত index-এর write cost নিয়ে ব্যবহারিক আলোচনা।"
pubDate: 2026-12-25
author: "Riaj Hasan Pranto"
category: "Database"
tags: [MongoDB, Indexing, Query Optimization, Performance, বাংলা]
featured: false
cover: "/images/blog-cover.svg"
coverAlt: "Database index ও query optimization-এর illustration"
lang: "bn"
---

একটি collection-এ document-এর সংখ্যা বাড়লে নির্দিষ্ট data খুঁজতে database-কে অনেক document পরীক্ষা করতে হতে পারে। Index search process দ্রুত করতে সাহায্য করে। তবে index যোগ করলেই সব query দ্রুত হবে—এমন নয়।

## Index কীভাবে কাজ করে?

Index হলো collection-এর data-এর ওপর তৈরি একটি আলাদা data structure, যা নির্দিষ্ট field-এর value এবং সংশ্লিষ্ট document খুঁজে পেতে সাহায্য করে। বইয়ের শেষে থাকা index-এর সঙ্গে ধারণাটি তুলনা করা যায়।

Index না থাকলে কোনো query-তে অনেক document পরীক্ষা করতে হতে পারে। উপযুক্ত index থাকলে database কম document বা index entry পরীক্ষা করেই ফল পেতে পারে।

## Single-field ও unique index

Application নিয়মিত `email` দিয়ে user খুঁজলে `email` field-এ index উপকারী হতে পারে। Email unique হওয়া business requirement হলে unique index duplicate email ঠেকাতেও সাহায্য করে।

Unique index তৈরির আগে existing data-তে duplicate value আছে কি না পরীক্ষা করুন। নইলে index তৈরি ব্যর্থ হতে পারে।

## Compound index

একাধিক field একসঙ্গে filter বা sort করা হলে compound index দরকার হতে পারে। যেমন `status` দিয়ে filter এবং `createdAt` দিয়ে descending sort করা query-এর জন্য field order গুরুত্বপূর্ণ।

MongoDB-তে compound index-এর field order query support-এ প্রভাব ফেলে। Equality, Sort, Range—এই ক্রমকে বোঝাতে ESR guideline ব্যবহার করা হয়। তবে বাস্তব query shape ও selectivity দেখে সিদ্ধান্ত নিতে হবে।

## explain() দিয়ে পরীক্ষা করুন

শুধু অনুমান করে index তৈরি করবেন না। `explain()` দিয়ে query planner কোন plan বেছে নিচ্ছে তা পরীক্ষা করুন। `COLLSCAN` সাধারণত collection scan এবং `IXSCAN` index scan বোঝায়।

`totalDocsExamined`, `totalKeysExamined` এবং execution time-এর মতো তথ্য দেখে query কতটা কাজ করছে বুঝতে পারবেন। Representative data ও query দিয়ে পরীক্ষা করা জরুরি।

## অতিরিক্ত index-এর খরচ

প্রতিটি index disk space ব্যবহার করে। Insert, update ও delete-এর সময় সংশ্লিষ্ট index-ও maintain করতে হয়। তাই অপ্রয়োজনীয় index write performance কমাতে পারে এবং storage বাড়ায়।

Application-এর বাস্তব query pattern ও monitoring data দেখে index নির্বাচন করুন। ভালো indexing মানে বেশি index নয়; workload-এর জন্য সঠিক index।
