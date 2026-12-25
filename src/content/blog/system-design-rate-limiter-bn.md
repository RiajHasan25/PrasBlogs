---
title: "System Design: API Rate Limiter কীভাবে কাজ করে?"
description: "Fixed Window, Sliding Window, Token Bucket algorithm এবং distributed backend-এ Redis ব্যবহারের trade-off বাংলায়।"
pubDate: 2026-12-25
author: "Riaj Hasan Pranto"
category: "System Design"
tags: [System Design, Rate Limiting, Backend, Redis, API Security, বাংলা]
featured: false
cover: "/images/auth-flow.svg"
coverAlt: "API rate limiting request flow-এর illustration"
lang: "bn"
---

একটি API যদি নির্দিষ্ট সময়ের মধ্যে অসংখ্য request গ্রহণ করে, তাহলে server resource শেষ হয়ে যেতে পারে বা অন্য user-এর request ধীর হয়ে যেতে পারে। Rate limiter নির্দিষ্ট client বা identity কত request করতে পারবে তার সীমা নির্ধারণ করে।

## Limit কীসের ভিত্তিতে হবে?

Rate limit IP address, authenticated user ID, API key বা endpoint-এর ভিত্তিতে নির্ধারণ করা যায়। Login endpoint-এ IP এবং account—দুই দিক বিবেচনা করা দরকার হতে পারে। তবে shared network-এ অনেক user একই IP ব্যবহার করতে পারে, তাই শুধু IP-ভিত্তিক limit legitimate user-কে block করতে পারে।

## Fixed Window Counter

Fixed Window-তে সময়কে নির্দিষ্ট window-তে ভাগ করা হয়। যেমন প্রতি মিনিটে সর্বোচ্চ ১০০ request। Counter window-এর শুরুতে reset হয়।

এটি implement করা সহজ এবং storage কম লাগে। কিন্তু window boundary-তে burst হতে পারে: এক window-এর শেষ মুহূর্তে ১০০ এবং পরের window-এর শুরুতে আরও ১০০ request আসতে পারে।

## Sliding Window

Sliding Window আগের নির্দিষ্ট সময়সীমার request বিবেচনা করে। এতে boundary burst কমানো যায়। Log-based sliding window নির্ভুল হলেও প্রতিটি request-এর timestamp সংরক্ষণ করতে হয়, যা memory ও processing cost বাড়াতে পারে।

Sliding window counter fixed window-এর তুলনায় smoother approximation দিতে পারে।

## Token Bucket

Token Bucket-এ bucket-এ token জমা হয় নির্দিষ্ট rate-এ। প্রতিটি request একটি token ব্যবহার করে। Token না থাকলে request reject বা delay করা হয়।

এই পদ্ধতি average request rate নিয়ন্ত্রণের পাশাপাশি সীমিত burst allow করতে পারে। Traffic pattern অনুযায়ী bucket capacity এবং refill rate নির্ধারণ করতে হয়।

## Distributed system-এ Redis

একাধিক backend instance থাকলে প্রতিটি server-এর local memory counter আলাদা হবে। ফলে user এক server-এ limit শেষ করলেও অন্য server-এ request পাঠাতে পারবে।

Shared Redis store ব্যবহার করলে সব instance একই counter বা token state দেখতে পারে। Concurrent request-এর race condition এড়াতে atomic operation বা Lua script-এর মতো mechanism দরকার হতে পারে।

## Limit অতিক্রম করলে

সাধারণত `429 Too Many Requests` response পাঠানো হয়। প্রয়োজনে `Retry-After` header দিয়ে client-কে কখন আবার চেষ্টা করতে পারবে জানানো যায়।

Policy স্পষ্ট রাখুন: limit per second, minute নাকি hour; কোন identity-তে apply হবে; trusted proxy থেকে IP কীভাবে নির্ধারণ হবে; এবং Redis unavailable হলে fail-open নাকি fail-closed হবে।

Rate limiter শুধু counter নয়। এটি identity, algorithm, distributed state, atomicity, failure handling এবং user experience-এর সমন্বয়।
