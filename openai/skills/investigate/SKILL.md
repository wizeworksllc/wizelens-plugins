---
name: investigate
description: Find out what broke or got slow in an app that sends traces to WizeLens, using the read-only WizeLens tools. Use when someone asks what broke, why something is slow, where an error comes from, about N+1 or slow queries, or for a report on how their services are doing.
---

# Investigate with WizeLens

WizeLens records what every request did, from the browser down to the SQL, across every service. Its tools only read.
Answer from what they return, and say which tool and time range an answer came from.

## Start wide, then narrow

1. **How is everything doing?** `get_overview` for the range the person cares about (`1h`, `6h`, `24h`, `7d`). With
   several projects and no `project`, it covers all of them. If the connection has more than one project, call
   `list_projects` first when the person names one.
2. **What is wrong right now?** `list_problems` gives services and endpoints above their normal error rate, p95, or
   traffic, each with a suspected cause (a release, a new error, a query, a service further down).
3. **Which endpoint?** `group_requests` sorted by `errors`, `errorRate`, or `p95`. `get_timeseries` shows when it
   started.
4. **Which request?** `list_traces` with `status: "error"` or `minDurationMs`, or `search` with the search language
   (`search_fields` lists what can be searched).
5. **What did it do?** `get_trace` with the trace id: every span and log line across every service, in order.

## Questions with their own tool

| Question | Tool |
|---|---|
| What broke, with stack traces? | `get_errors` |
| Which queries are slow? | `find_slow_queries` |
| Where are the N+1 queries or HTTP calls? | `find_n_plus_one` |
| What security risks does real traffic show? | `find_security_issues` |
| How are CPU, memory, or a custom metric doing? | `list_metrics`, then `get_metric` |
| Which alerts are firing? | `get_alerts` |
| Show me a dashboard page (database, errors, a user) | `get_page` |

## Giving the answer

- Lead with the finding, then the evidence: the endpoint, the count, the p95, the trace id.
- For an N+1 or a slow query, quote the SQL and point at the code that issues it if the trace names it.
- Say what WizeLens could not see. A service that does not send traces is not in the data.
- Values such as passwords and tokens show as `[redacted]`. That is WizeLens protecting them, not missing data.
