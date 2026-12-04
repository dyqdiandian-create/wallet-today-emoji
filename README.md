[![make.fun bounty](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![wallet-today-emoji rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/dyqdiandian-create/wallet-today-emoji/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![wallet-today-emoji reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/dyqdiandian-create/wallet-today-emoji/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)

An entry in [One Emoji for Your Wallet Today](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9) on make.fun.

# Wallet Today Emoji

**One emoji. That is the whole entry.**

The program in `main.ts` (Node 22, standard library only) writes exactly
one emoji — the melting face — to `/output/entry.txt`, and nothing else:
no words, no letters, no numbers, no second emoji.

Why the melting face? A wallet today rarely dies in one dramatic crash.
It melts — slowly, smiling on the surface, already a puddle underneath.
Every trader has watched a balance liquefy like that and instantly gets
it. The emoji is a single Unicode code point (U+1FAE0), with no
variation selector and no ZWJ sequence, so the entry is strictly one
emoji and nothing else.

## Run it

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
