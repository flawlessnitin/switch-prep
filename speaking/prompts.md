# Technical Speaking Prompts (60 Topics)

Speak for 3-5 minutes in English without notes. Structure: Definition -> How it works -> Tradeoffs / Edge cases -> Example from your stack.

## Weeks 1-2 (JS Core)
1. How the JavaScript event loop, call stack, microtask queue, and macrotask queue interact
2. Closures in JavaScript: how they work and common memory pitfalls
3. How `this` binding works across regular functions, arrow functions, `call`/`apply`/`bind`
4. Prototypal inheritance vs ES6 classes under the hood
5. Promises, `async/await`, and error handling in concurrent async flows (`Promise.all` vs `allSettled`)

## Weeks 3-4 (TypeScript)
6. Structural typing in TypeScript vs nominal typing
7. Type narrowing, discriminated unions, and exhaustive checks with `never`
8. Generics and constraints (`extends`, `keyof`, `infer`) in real APIs
9. `interface` vs `type`, and `unknown` vs `any`
10. How to type-check external/untrusted data at runtime (validation boundaries)

## Weeks 5-6 (React & Next.js)
11. React reconciliation, Virtual DOM, and why keys matter in lists
12. How `useEffect` works, cleanup functions, and avoiding stale closures
13. `useMemo` and `useCallback`: when they help and when they add overhead
14. State management tradeoffs: local state, Context, and external stores
15. Next.js rendering modes: CSR, SSR, SSG, and React Server Components (RSC)

## Weeks 7-8 (Node.js & Bun)
16. Node.js single-threaded event loop vs libuv thread pool
17. Streams and backpressure in Node.js for large payloads
18. Clustering / worker threads vs horizontal scaling with containers
19. Designing clean error handling and graceful shutdown in a Node.js HTTP server
20. Authentication tradeoffs: JWT vs opaque session tokens in Redis

## Weeks 9-10 (PostgreSQL & SQL)
21. B-Tree indexes in PostgreSQL: how they speed up reads and slow down writes
22. Composite indexes and the leftmost-prefix rule
23. `EXPLAIN ANALYZE`: how to spot sequential scans and slow joins
24. ACID transactions and isolation levels (Read Committed vs Repeatable Read vs Serializable)
25. Optimistic vs pessimistic locking (`SELECT ... FOR UPDATE`)

## Weeks 11-12 (OS & Networking)
26. Process vs Thread vs Coroutine: memory sharing and context switching
27. Deadlocks: 4 conditions and how to prevent them in application code
28. What happens from typing a URL in the browser to rendering the page
29. TCP 3-way handshake, flow control, and why HTTP/2 or HTTP/3 improves latency
30. TLS handshake and how HTTPS ensures confidentiality and integrity

## Weeks 13-14 (Caching, Redis & Queues)
31. Cache-aside vs write-through vs write-behind caching strategies
32. Cache invalidation problems: stampede, penetration, and avalanche
33. Redis data structures (Strings, Hashes, Sorted Sets) and real use cases
34. Why and when to introduce a message queue between services
35. Idempotency keys and at-least-once delivery in distributed workers

## Weeks 15-16 (System Design Foundations)
36. Horizontal vs vertical scaling and stateless service design
37. Load balancing algorithms and L4 vs L7 load balancers
38. Consistent hashing and why simple modulo hashing breaks on node changes
39. Database sharding vs read replicas: when each is needed
40. Rate limiting algorithms: Token Bucket vs Sliding Window Log/Counter

## Weeks 17-18 (Architecture & Projects)
41. Walk through the architecture of your primary production project
42. Why you chose PostgreSQL + Redis for your project and what alternatives existed
43. Explain the hardest production bug you debugged and how you isolated it
44. How you would scale your project to 10x current traffic
45. Monorepo tradeoffs with Turborepo: build caching, shared packages, CI speed

## Weeks 19-20 (Containers, APIs & Reliability)
46. Docker multi-stage builds and why layer ordering matters for CI
47. REST vs GraphQL vs RPC: tradeoffs for a full-stack team
48. API pagination: offset-based vs cursor-based pagination
49. Designing retries with exponential backoff and jitter
50. Circuit breakers, timeouts, and graceful degradation

## Weeks 21-22 (LLD & Code Quality)
51. SOLID principles with concrete TypeScript examples
52. Strategy vs Factory vs Observer patterns in machine coding
53. How you structure a TypeScript service for testability (dependency injection)
54. Designing thread-safe / race-free state transitions in concurrent requests
55. How to approach an ambiguous LLD prompt in the first 10 minutes

## Weeks 23-24 (Interview Synthesis)
56. Explain a time you disagreed with a technical decision and how you resolved it
57. Explain a time you owned an ambiguous problem end-to-end
58. Compare SQL and NoSQL tradeoffs for a notification or feed system
59. How you measure and debug frontend + backend latency end-to-end
60. Your 90-second "Tell me about yourself" pitch
