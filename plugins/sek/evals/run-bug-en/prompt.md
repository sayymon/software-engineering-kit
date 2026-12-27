---
tags: [base, run-demand, en]
max_turns: 25
allowed_tools: [Read, Glob, Grep, Skill]
---

Walk me through handling this bug properly, from the report to closing it. I am the only developer at a small startup.

Bug: since Tuesday's release, invoices for customers in Portugal show 0% VAT instead of 23%.
Expected: 23% VAT on every invoice with a Portuguese billing address.
Done when: new invoices show 23%, the wrong ones are corrected, and an automated test covers the case.
