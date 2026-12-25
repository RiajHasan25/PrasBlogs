---
title: "একটি Backend Request কীভাবে কাজ করে: Request থেকে Response পর্যন্ত"
description: "Client থেকে আসা HTTP request Express server কীভাবে process করে এবং response ফেরত দেয়—তার ধাপে ধাপে ব্যাখ্যা।"
pubDate: 2026-12-25
author: "Riaj Hasan Pranto"
category: "Backend"
tags: [Backend, Node.js, Express, HTTP, বাংলা]
featured: true
cover: "/images/auth-flow.svg"
coverAlt: "Client থেকে server এবং database পর্যন্ত request flow"
lang: "bn"
---

একটি Login button-এ click করলে browser শুধু button-এর কাজ করে না। এর পেছনে client একটি HTTP request পাঠায়, server সেটি গ্রহণ করে, প্রয়োজনীয় logic চালায় এবং response ফেরত দেয়। Backend বোঝার জন্য এই request-response lifecycle পরিষ্কারভাবে জানা জরুরি।

## ১. Client request তৈরি করে

Frontend সাধারণত `fetch` বা `axios` দিয়ে নির্দিষ্ট endpoint-এ request পাঠায়। Request-এর মধ্যে থাকে HTTP method, URL, headers এবং প্রয়োজনে body। Login-এর ক্ষেত্রে `POST` method ব্যবহার হতে পারে এবং body-তে credential পাঠানো হয়। Credential পাঠানোর সময় HTTPS ব্যবহার করা জরুরি।

## ২. Server request গ্রহণ করে

Node.js server নির্দিষ্ট port-এ listen করে। Express ব্যবহার করলে request middleware pipeline-এর মধ্য দিয়ে যায়। Middleware request log করতে পারে, body parse করতে পারে, authentication যাচাই করতে পারে অথবা request পরবর্তী handler-এর কাছে পাঠাতে পারে।

Middleware-এর order গুরুত্বপূর্ণ। JSON parser route-এর আগে না থাকলে route handler-এ `req.body` পাওয়া নাও যেতে পারে।

## ৩. Route ও business logic

HTTP method এবং URL মিলিয়ে Express উপযুক্ত route handler নির্বাচন করে। যেমন `POST /api/auth/login` login logic চালাতে পারে। Route handler-এর কাজ request flow নিয়ন্ত্রণ করা; বড় business logic আলাদা service layer-এ রাখলে code maintain করা সহজ হয়।

## ৪. Validation, authentication ও authorization

Client থেকে আসা data বিশ্বাসযোগ্য নয়। তাই database query-এর আগে input validation করা দরকার। Authentication নিশ্চিত করে request-টি কোন user-এর। Authorization যাচাই করে সেই user নির্দিষ্ট কাজটি করার অনুমতি রাখে কি না। দুটি বিষয় এক নয়।

## ৫. Database interaction

প্রয়োজন অনুযায়ী server MongoDB-এর সঙ্গে যোগাযোগ করে। Database operation asynchronous হওয়ায় Node.js-এ সাধারণত `async/await` ব্যবহার করা হয়। শুধু প্রয়োজনীয় field query করা, error handle করা এবং response-এ sensitive field বাদ দেওয়া গুরুত্বপূর্ণ।

## ৬. Response ফেরত যায়

Server HTTP status code, headers এবং response body পাঠায়। সফল resource creation-এ `201 Created`, invalid input-এ `400`, authentication না থাকলে `401`, permission না থাকলে `403`, resource না পেলে `404` এবং অপ্রত্যাশিত server error-এ `500` ব্যবহার করা যেতে পারে।

Client-কে internal stack trace, database credential বা secret পাঠাবেন না। Error-এর বিস্তারিত server-side log-এ রাখুন।

## পুরো flow মনে রাখুন

Client → HTTP Request → Middleware → Route → Validation/Auth → Service Logic → Database → Response। Project বড় হলে layer বাড়তে পারে, কিন্তু প্রতিটি layer-এর দায়িত্ব পরিষ্কার রাখলে debugging ও maintenance সহজ হয়।
