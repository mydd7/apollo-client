---
"@apollo/client": patch
---

Prevent `concatPagination` from throwing when a nullable list field receives a `null` value. The existing cached list is kept, matching the behavior of `offsetLimitPagination` and `relayStylePagination`.
