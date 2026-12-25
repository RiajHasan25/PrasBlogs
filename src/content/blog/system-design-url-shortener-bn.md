---
title: "System Design: একটি URL Shortener কীভাবে Design করবেন?"
description: "URL shortener-এর API, short code generation, MongoDB schema, caching, redirect flow এবং scalability trade-off বাংলায়।"
pubDate: 2026-12-25
author: "Riaj Hasan Pranto"
category: "System Design"
tags: [System Design, URL Shortener, Backend, MongoDB, বাংলা]
featured: false
cover: "/images/blog-cover.svg"
coverAlt: "URL shortener system architecture-এর illustration"
lang: "bn"
---

একটি URL shortener দেখতে ছোট feature মনে হলেও এর পেছনে বেশ কিছু system design decision থাকে। User একটি দীর্ঘ URL জমা দেয়, system একটি ছোট code তৈরি করে এবং সেই code ব্যবহার করে original URL-এ redirect করে।

## Functional requirement

প্রথমে system কী করবে তা নির্ধারণ করুন। User long URL জমা দিয়ে short URL পাবে। Short URL open করলে original URL-এ redirect হবে। প্রয়োজনে custom alias, expiration time এবং click analytics যোগ করা যেতে পারে।

সব feature প্রথম version-এ রাখার দরকার নেই। Core requirement আগে স্থির করুন।

## API design

একটি endpoint URL তৈরি করতে পারে: `POST /api/urls`। Request body-তে long URL থাকবে এবং response-এ short URL বা short code ফেরত আসবে।

Redirect-এর জন্য `GET /:code` route ব্যবহার করা যায়। Code পাওয়া গেলে database থেকে original URL বের করে redirect response পাঠানো হবে।

## Short code তৈরি

একটি পদ্ধতি হলো unique numeric ID নিয়ে সেটিকে Base62 string-এ রূপান্তর করা। Base62-তে ০-৯, a-z এবং A-Z ব্যবহার করা যায়।

Distributed system-এ ID generation strategy গুরুত্বপূর্ণ। একাধিক server যেন একই ID তৈরি না করে, সে ব্যবস্থা দরকার। Random code ব্যবহার করলে collision check করতে হবে; collision হলে নতুন code তৈরি করতে হবে।

## MongoDB schema

একটি document-এ `code`, `originalUrl`, `createdAt`, `expiresAt` এবং প্রয়োজনে `ownerId` রাখা যেতে পারে।

`code` field-এ unique index থাকা জরুরি, যাতে duplicate short code তৈরি না হয়। Expiration requirement থাকলে TTL index ব্যবহার করা যায়; তবে TTL deletion নির্দিষ্ট মুহূর্তে ঘটবে—এমন নিশ্চয়তা ধরে business logic তৈরি করবেন না। Redirect-এর সময় expiry নিজেও যাচাই করুন।

## Redirect flow ও caching

প্রথমে cache-এ code আছে কি না দেখা যায়। Cache hit হলে দ্রুত original URL পাওয়া যায়। Cache miss হলে MongoDB থেকে document পড়ে cache update করা যায়।

একটি code-এর lookup বারবার হলে cache database read কমাতে পারে। তবে cache invalidation, expiration এবং stale data কীভাবে handle হবে তা ঠিক করতে হবে।

Redirect status code নির্বাচনও গুরুত্বপূর্ণ। Temporary redirect-এর জন্য `302` বা `307`, আর স্থায়ী redirect-এর জন্য `301` বা `308` ব্যবহার করা যায়। Permanent redirect browser বা intermediary cache করতে পারে, তাই mapping পরিবর্তন হতে পারে এমন ক্ষেত্রে সিদ্ধান্ত সতর্কভাবে নিতে হবে।

## Abuse ও security

URL shortener phishing, malware এবং spam link ছড়ানোর কাজে অপব্যবহৃত হতে পারে। তাই URL validation, rate limiting, abuse reporting, blocklist এবং প্রয়োজনে destination safety check বিবেচনা করুন।

## Scale করার সময়

Traffic বাড়লে cache, database index, read replica, partitioning এবং analytics pipeline নিয়ে ভাবতে হবে। Click analytics-এর প্রতিটি event synchronousভাবে redirect request-এ process করলে latency বাড়তে পারে। Event queue বা asynchronous processing ব্যবহার করা যায়।

System design-এর লক্ষ্য শুরুতেই জটিল architecture বানানো নয়। Requirement অনুযায়ী সহজ design তৈরি করুন, তারপর measured bottleneck অনুযায়ী scale করুন।
