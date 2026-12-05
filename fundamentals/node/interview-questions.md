# Node.js & Bun Interview Questions

- [ ] How does the Node.js event loop differ from the browser event loop (phases, `process.nextTick` vs `setImmediate`)?
- [ ] What tasks run on the libuv thread pool vs OS async primitives?
- [ ] Why can CPU-bound work block a Node.js server, and how do you offload it (Worker Threads, child processes, queues)?
- [ ] Explain Node.js Streams (Readable, Writable, Transform) and how backpressure works.
- [ ] Compare `cluster` module / PM2 vs running multiple containers behind a load balancer.
- [ ] How do you implement graceful shutdown (`SIGTERM`, `SIGINT`, draining connections, closing DB/Redis)?
- [ ] How do you prevent unhandled promise rejections and uncaught exceptions from crashing or leaking?
- [ ] Compare Express/Fastify middleware models and error-handling patterns.
- [ ] How do you structure authentication and authorization (JWT vs Redis-backed sessions, refresh rotation)?
- [ ] What are common Node.js security risks (prototype pollution, ReDoS, injection, SSRF, CORS misconfig)?
- [ ] How do you diagnose a memory leak or high CPU in a running Node.js service?
- [ ] How does Bun differ from Node.js in runtime, package management, and compatibility tradeoffs?
