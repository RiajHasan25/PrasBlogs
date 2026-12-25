---
title: "MongoDB Embedding নাকি Referencing: কোন Data Model কখন ব্যবহার করবেন?"
description: "MongoDB document design-এ embedding ও referencing-এর পার্থক্য, query pattern, duplication এবং update trade-off বাংলায়।"
pubDate: 2026-12-25
author: "Riaj Hasan Pranto"
category: "Database"
tags: [MongoDB, Database Design, Embedding, Referencing, বাংলা]
featured: true
cover: "/images/blog-cover.svg"
coverAlt: "Database document structure-এর abstract illustration"
lang: "bn"
---

MongoDB একটি document-oriented database। এখানে data কীভাবে document-এর মধ্যে সাজাবেন, সেটি শুধু schema-এর বিষয় নয়—query performance, update complexity এবং application architecture-এর ওপরও প্রভাব ফেলে।

MongoDB-তে related data রাখার দুটি প্রচলিত পদ্ধতি হলো embedding এবং referencing।

## Embedding কী?

Embedding-এ related data একই document-এর ভেতরে subdocument বা array হিসেবে রাখা হয়। যেমন একটি blog post-এর সঙ্গে তার ছোট comments list রাখা যেতে পারে।

যদি application প্রায়ই post পড়ার সময় comments-ও একসঙ্গে দেখায় এবং comments-এর সংখ্যা নিয়ন্ত্রিত থাকে, embedding সুবিধাজনক হতে পারে। একটি document read করেই related তথ্য পাওয়া যায়।

তবে embedded array অনিয়ন্ত্রিতভাবে বড় হতে দেওয়া উচিত নয়। MongoDB document-এর size limit আছে, এবং বড় array read ও update operation-কে ব্যয়বহুল করতে পারে।

## Referencing কী?

Referencing-এ একটি document অন্য document-এর `_id` সংরক্ষণ করে। যেমন `orders` collection-এর document-এ `userId` রাখা হতে পারে, যা `users` collection-এর document নির্দেশ করে।

User-এর তথ্য অনেক order-এ ব্যবহৃত হলে referencing duplicate data কমাতে সাহায্য করে। তবে related data দরকার হলে অতিরিক্ত query বা `$lookup` প্রয়োজন হতে পারে।

## সিদ্ধান্ত নেওয়ার আগে প্রশ্ন করুন

- কোন data প্রায়ই একসঙ্গে read হয়?
- Related item-এর সংখ্যা সীমিত, নাকি অনিয়ন্ত্রিতভাবে বাড়তে পারে?
- একই তথ্য কত ঘনঘন update হয়?
- Relationship one-to-one, one-to-many, নাকি many-to-many?
- Read performance, write cost এবং consistency—কোনটি বেশি গুরুত্বপূর্ণ?

## বাস্তব উদাহরণ

একটি e-commerce system-এ order-এর মধ্যে purchase করার সময়কার product name ও price snapshot রাখা যুক্তিযুক্ত হতে পারে। ভবিষ্যতে product-এর বর্তমান price বদলালেও পুরোনো order-এর price বদলানো উচিত নয়।

অন্যদিকে order-এর সঙ্গে user-এর সম্পূর্ণ profile copy না করে `userId` reference রাখা ভালো হতে পারে। এতে profile update-এর সময় সব order পরিবর্তন করতে হয় না।

## কোনো একটিই সব ক্ষেত্রে সেরা নয়

Embedding দ্রুত read এবং document locality দিতে পারে, কিন্তু duplication ও document growth-এর ঝুঁকি আছে। Referencing duplication কমাতে পারে, কিন্তু read path জটিল করতে পারে।

সঠিক design নির্ধারণ করুন application-এর query pattern, data growth, update frequency এবং consistency requirement দেখে। শুধু relational database-এর normalization rule অনুসরণ করে MongoDB schema তৈরি করবেন না।
