# Yogi AI

Yogi is a multilingual AI assistant project.

## Product direction
- Languages: English, Swedish, Kannada and Hindi
- Personality: professional, intelligent and friendly
- Model: open-weight model hosted on infrastructure we control
- Cost approach: start with a small deployment and scale inference capacity when usage justifies it

## Milestone 1
A minimal Cloudflare Worker foundation with a landing page and health endpoint.

- `/` — landing page
- `/api/health` — service health
- `/api/chat` — reserved endpoint; returns 503 until a model inference service is configured

## Deployment
The Worker is deployed directly through the Cloudflare API for the initial bootstrap. The next step is to connect GitHub-based builds so commits can deploy automatically. The custom domain `yogi-ai.com` is not yet attached to the connected Cloudflare account; the current deployment uses the workers.dev address.

## Security and production readiness
Do not add model credentials to source control. Configure secrets through Cloudflare. Before public launch, add authentication, request validation, abuse protection, rate limiting, privacy controls and monitoring. The chat endpoint is intentionally not connected to a model yet.
