# Yogi architecture — initial decision

## Edge application
Cloudflare Worker serves the web entry point and API routes. The first milestone is intentionally small and keeps the model outside the Worker runtime.

## Inference
An open-weight multilingual model will run on a separately managed GPU host behind an authenticated OpenAI-compatible API. The Worker will become the controlled application gateway. No provider or model credentials belong in the repository.

## Languages and behavior
English, Swedish, Kannada and Hindi. Professional, intelligent and friendly.

## Later milestones
1. Connect and evaluate a multilingual model on affordable GPU infrastructure.
2. Implement secure chat proxying, authentication, rate limits and streaming.
3. Add persistent conversation storage and user-controlled memory.
4. Add evaluation, observability and deployment automation.
