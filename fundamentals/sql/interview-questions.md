# SQL & PostgreSQL Interview Questions

- [ ] What is database normalization (1NF, 2NF, 3NF) and when is denormalization justified?
- [ ] Compare `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN`, `FULL OUTER JOIN`, and `CROSS JOIN`.
- [ ] What is the difference between `WHERE` and `HAVING`?
- [ ] How do window functions (`ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LAG`, `LEAD`) differ from `GROUP BY`?
- [ ] How does a B-Tree index work internally, and why can an index slow down writes?
- [ ] Explain composite indexes and the leftmost-prefix rule.
- [ ] When does PostgreSQL choose a Sequential Scan over an Index Scan?
- [ ] How do you read `EXPLAIN ANALYZE` output (cost, actual time, rows, buffers, scan/join types)?
- [ ] Explain ACID properties and what each guarantees.
- [ ] Compare isolation levels: Read Uncommitted, Read Committed, Repeatable Read, Serializable.
- [ ] Explain dirty reads, non-repeatable reads, and phantom reads.
- [ ] How does MVCC work in PostgreSQL, and why does `VACUUM` matter?
- [ ] Compare optimistic locking (version column) vs pessimistic locking (`SELECT ... FOR UPDATE`).
- [ ] How does connection pooling (e.g., PgBouncer) help PostgreSQL under high concurrency?
- [ ] Compare offset pagination (`LIMIT/OFFSET`) vs keyset/cursor pagination.
