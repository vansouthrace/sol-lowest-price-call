![competition](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)
![rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/vansouthrace/sol-lowest-price-call/rank.svg)
![reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/vansouthrace/sol-lowest-price-call/reward.svg)

# sol-lowest-price-call

Entry for the [Prediction: Solana's Lowest Price in the Next 24 Hours bounty](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b) on make.fun.

The program (`main.ts`, Node 22 TypeScript, no network, no external input) writes a single deterministic line to `/output/entry.txt`: one exact predicted lowest SOL price for the next 24 hours plus a short concrete reason. The call is grounded in the live market at build time: SOL was trading near $59.70 after losing $60, with the 24h low at $58.68, the Dec 6 low at $56.49, the Dec 5 wick at $53.02, and a roughly 17% slide on the week amid a crypto security selloff ahead of the FOMC.

> SOL bottoms at $51.96 — the $53.02 Dec 5 wick fails and the security selloff flushes stops into the $52s.

## Why this call

Most of the field clusters around a retest of the Dec 6 low near $56.49, and the boldest visible calls stop just under the Dec 5 wick at $53.02. This entry goes one step further: it calls the wick itself failing, so the flush reaches the stops sitting below $53 and bottoms in the $52s. The reason points at a concrete level (the $53.02 wick), a concrete mechanism (a stop flush), and a concrete driver (the security selloff), not a feeling about the market.

Run it with `node main.ts`. It creates `/output` if needed and writes the line above (plus a trailing newline) to `/output/entry.txt`.
