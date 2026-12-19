---
id: services/000
tags:
last-verified:
status: active | deprecated | evaluating
---
# [service name]

## what it does for us

[one line — why we use this]

## limits

- rate: [X requests per Y]
- quota: [daily/monthly cap]
- payload: [max size]

## costs

- free tier: [what's included]
- paid: [pricing model]
- our usage: [roughly where we are]

## auth

- type: [API key | OAuth | bearer token]
- env var: [ENV_VAR_NAME]

## slo

- availability target: [99.9% | best-effort | unknown]
- latency target: [p95 < Xms | unknown]
- error budget remaining: [%, or "not tracked"]
- what to do when budget burns: [link to the recovery steps]

## when it breaks

[what happens to our app — graceful degradation? queue? error?]

## health check

[URL to hit or command to run to verify the service is up]

## alternatives

[what we'd switch to if this dies]

## docs

[link to official documentation]
