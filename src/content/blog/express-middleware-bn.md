---
title: "Express Middleware: Backend Request-এর মাঝখানে কী ঘটে?"
description: "Express middleware, next(), middleware order, authentication এবং centralized error handling সহজ বাংলায়।"
pubDate: 2026-12-25
author: "Riaj Hasan Pranto"
category: "Backend"
tags: [Express, Middleware, Node.js, Backend, বাংলা]
featured: false
cover: "/images/auth-flow.svg"
coverAlt: "Express request pipeline-এর illustration"
lang: "bn"
---

Express.js-এ middleware হলো এমন function, যা request এবং response-এর মাঝের processing-এ অংশ নেয়। একটি request route handler-এ পৌঁছানোর আগে একাধিক middleware পার হতে পারে। তাই middleware বোঝা মানে Express application-এর execution flow বোঝা।

## Middleware কী করতে পারে?

Middleware request object (`req`), response object (`res`) এবং পরবর্তী middleware-এ যাওয়ার function (`next`) পায়। এটি request log করতে পারে, body parse করতে পারে, user authenticate করতে পারে, rate limit প্রয়োগ করতে পারে অথবা request reject করতে পারে।

## next() কেন গুরুত্বপূর্ণ?

`next()` call করার অর্থ Express-কে পরবর্তী matching middleware বা route handler চালাতে বলা। কোনো middleware response না পাঠালে এবং `next()`-ও call না করলে request ঝুলে থাকতে পারে।

আবার একই request-এ ভুল করে একাধিকবার response পাঠালে “headers already sent” ধরনের error হতে পারে। তাই প্রতিটি branch-এ response পাঠাবেন, নাকি `next()` call করবেন—তা পরিষ্কার রাখুন।

## Middleware order

Express middleware সাধারণত register করার order-এ execute হয়। JSON parser, cookie parser বা request logger-এর মতো middleware route-এর আগে বসাতে হয়, যদি route-এ সেগুলোর parsed data দরকার হয়।

Authentication middleware protected route-এর আগে থাকা উচিত। তবে public route-কে ভুল করে authentication middleware-এর পেছনে রাখলে সেটিও login ছাড়া ব্যবহার করা যাবে না।

## Application-level ও route-level middleware

Application-level middleware পুরো application বা নির্দিষ্ট path-এর request-এ কাজ করতে পারে। Route-level middleware নির্দিষ্ট route group বা endpoint-এ ব্যবহার করা যায়।

যেমন সব API request log করার middleware application-level হতে পারে। শুধু `/admin` route-এ role যাচাই করার middleware route-level রাখা যায়।

## Error-handling middleware

Express-এর error-handling middleware সাধারণত চারটি parameter নেয়: `err`, `req`, `res`, `next`। এটি application-এর শেষে register করা হয়, যাতে আগের middleware বা route থেকে আসা error handle করতে পারে।

Production response-এ generic error message পাঠান এবং বিস্তারিত server-side log-এ রাখুন। Stack trace বা internal implementation detail client-কে দেখানো নিরাপদ নয়।

## ভালো middleware design

Authentication, authorization, validation এবং logging এক function-এ গুঁজে না দিয়ে আলাদা রাখুন। প্রতিটি middleware-এর দায়িত্ব ছোট ও নির্দিষ্ট হলে test করা সহজ হয়। Middleware-এর order এবং error path—দুটিই পরীক্ষা করুন।
