---
title: "Backend-এ Password নিরাপদে সংরক্ষণ করবেন কীভাবে?"
description: "Password hashing, salt, bcrypt ও Argon2, login verification এবং credential security-এর মৌলিক বিষয় বাংলায়।"
pubDate: 2026-12-25
author: "Riaj Hasan Pranto"
category: "Backend"
tags: [Backend, Security, Password Hashing, Node.js, বাংলা]
featured: false
cover: "/images/auth-flow.svg"
coverAlt: "Authentication security flow-এর illustration"
lang: "bn"
---

User registration তৈরি করার সময় password database-এ কীভাবে রাখছেন, সেটি application security-এর গুরুত্বপূর্ণ সিদ্ধান্তগুলোর একটি। Password কখনো plain text হিসেবে সংরক্ষণ করা উচিত নয়। Database leak হলে plain-text password সরাসরি আক্রমণকারীর হাতে চলে যাবে।

## Encryption ও hashing এক নয়

Encryption সাধারণত key ব্যবহার করে data-কে এমনভাবে রূপান্তর করে, যাতে সঠিক key থাকলে original data পাওয়া যায়। Password storage-এর জন্য সাধারণত reversible encryption প্রয়োজন হয় না।

Hashing একমুখী প্রক্রিয়া। Password থেকে hash তৈরি করা হয়; login-এর সময় user-এর দেওয়া password verify করা হয়। উদ্দেশ্য original password উদ্ধার করা নয়, বরং দেওয়া password সঠিক কি না যাচাই করা।

## Salt কেন দরকার?

Salt হলো প্রতিটি password-এর জন্য ব্যবহৃত random value, যা hash calculation-এ যুক্ত হয়। ফলে একই password ব্যবহার করলেও আলাদা salt-এর কারণে hash আলাদা হতে পারে।

আধুনিক password-hashing library সাধারণত salt generation ও storage নিজে পরিচালনা করে। নিজে cryptographic algorithm বানানোর চেষ্টা করবেন না।

## bcrypt ও Argon2

bcrypt বহুল ব্যবহৃত password-hashing algorithm। Argon2-ও password hashing-এর জন্য তৈরি এবং memory ও computation cost configure করার সুযোগ দেয়।

Cost parameter এমনভাবে নির্বাচন করতে হবে, যাতে legitimate login গ্রহণযোগ্য সময়ে হয়, কিন্তু attacker-এর পক্ষে বিপুল সংখ্যক password guess করা ব্যয়বহুল হয়। Production hardware-এ benchmark করা জরুরি।

## Login verification flow

Registration-এর সময় server input validate করে password hash তৈরি করে database-এ hash সংরক্ষণ করে। Login-এর সময় server user record খুঁজে পায় এবং password-hashing library দিয়ে supplied password ও stored hash verify করে।

Password ভুল হলে generic authentication error দিন। Account আছে কি না আলাদা করে জানালে account enumeration-এর ঝুঁকি বাড়তে পারে।

## আরও কিছু নিরাপত্তা অভ্যাস

- Password বা password hash application log-এ লিখবেন না।
- HTTPS ছাড়া credential পাঠাবেন না।
- Login endpoint-এ rate limiting প্রয়োগ করুন।
- Password reset token random, short-lived এবং একবার ব্যবহারযোগ্য রাখুন।
- Credential পরিবর্তনের পর session বা refresh token revoke করার policy রাখুন।
- Database backup ও access permission সুরক্ষিত রাখুন।

Password hashing একা পুরো authentication system-কে নিরাপদ করে না। Secure transport, rate limiting, session management, monitoring এবং authorization—সব মিলিয়েই credential security তৈরি হয়।
