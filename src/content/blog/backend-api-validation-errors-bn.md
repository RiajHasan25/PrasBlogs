---
title: "Backend API Validation ও Error Handling: নির্ভরযোগ্য Response তৈরি"
description: "Express API-তে request validation, HTTP status code, centralized error handler এবং নিরাপদ error response design।"
pubDate: 2026-12-25
author: "Riaj Hasan Pranto"
category: "Backend"
tags: [Backend, Express, API Design, Validation, Error Handling, বাংলা]
featured: false
cover: "/images/auth-flow.svg"
coverAlt: "Backend API request validation ও error flow"
lang: "bn"
---

একটি API শুধু সঠিক input পেলেই কাজ করবে—এমন ধরে নেওয়া যায় না। Client ভুল data পাঠাতে পারে, request অসম্পূর্ণ হতে পারে, database unavailable হতে পারে। নির্ভরযোগ্য backend এসব পরিস্থিতি পরিকল্পিতভাবে handle করে।

## Client input বিশ্বাস করবেন না

Frontend-এ validation থাকলেও backend-এ validation বাধ্যতামূলক। API সরাসরি Postman, script বা অন্য client থেকেও call করা যায়।

প্রতিটি field-এর type, required status, length, allowed value এবং format যাচাই করুন। যেমন `age` number হতে হবে, `email` valid format হতে হবে, আর `role` কেবল অনুমোদিত value গ্রহণ করবে।

## Validation ও business rule আলাদা রাখুন

Validation দেখে input-এর shape ও format ঠিক আছে কি না। Business rule দেখে কাজটি domain-এর নিয়ম অনুযায়ী বৈধ কি না।

উদাহরণ: `quantity` positive integer কি না—এটি validation। কিন্তু stock-এর চেয়ে বেশি quantity order করা যাবে কি না—এটি business rule।

## HTTP status code অর্থপূর্ণভাবে ব্যবহার করুন

`200 OK` সফল read বা update response-এ, `201 Created` নতুন resource তৈরিতে এবং `204 No Content` body ছাড়া সফল response-এ ব্যবহার করা যায়।

`400 Bad Request` invalid request data, `401 Unauthorized` authentication অনুপস্থিত বা invalid, `403 Forbidden` authenticated user-এর permission না থাকা, `404 Not Found` resource না পাওয়া এবং `409 Conflict` state conflict বোঝাতে পারে।

`500 Internal Server Error` অপ্রত্যাশিত server-side failure-এর জন্য। সব error-কে `200` status দিয়ে পাঠালে client ও monitoring system সঠিকভাবে failure শনাক্ত করতে পারে না।

## Centralized error handling

প্রতিটি route-এ একই error response তৈরির code লিখলে duplication বাড়ে। Express-এর centralized error-handling middleware ব্যবহার করলে response format এক জায়গায় নিয়ন্ত্রণ করা যায়।

Client-কে প্রয়োজনীয় message ও machine-readable error code দিন। Database error বা internal exception সরাসরি client-কে পাঠাবেন না। বিস্তারিত server log-এ রাখুন।

## Async error handle করুন

Asynchronous route handler-এর rejected promise error middleware-এ পৌঁছাচ্ছে কি না নিশ্চিত করুন। ব্যবহৃত Express version ও async error handling strategy অনুযায়ী behavior যাচাই করা জরুরি।

## Testing checklist

Valid input, missing field, wrong type, invalid enum, unauthenticated request, forbidden request, missing resource, duplicate operation এবং database failure—সব path পরীক্ষা করুন। ভালো error handling মানে শুধু error message দেখানো নয়; failure-এর মধ্যেও system যেন predictable থাকে।
