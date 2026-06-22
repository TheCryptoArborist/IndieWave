# IndieWave Technologies

Mission: "The digital currency and promotion network for independent music."

IndieWave Technologies is the parent company. VibeLink is the MVP platform. VibeChain / VIBE is the utility coin used for promotion payments. Proof of Spin(TM) is the verification workflow for campaign completion.

This repository is a safe local/testnet-first build. Do not deploy to mainnet, do not use real private keys, and do not treat this as production-ready software.

## What This MVP Contains

- Next.js + TypeScript + Tailwind web app.
- Current Sui React wallet scaffold using `@mysten/dapp-kit-react` and `@mysten/sui`.
- Prisma + SQLite schema for local user, artist, DJ, campaign, proof, reputation, transaction, and admin metadata.
- Demo mode with 5 artists, 10 DJs, 8 campaigns, mock VIBE balances, mock Sui transaction digests, proof submissions, and simulated payout history.
- Sui Move package with VIBE coin, campaign escrow, Proof of Spin registry, and reputation placeholder modules.
- Move tests covering core lifecycle and access-control paths.
- Investor/demo documentation and Sui security review notes.

## Architecture

```text
Next.js app
  src/app                 UI routes and API routes
  src/components          Reusable product UI
  src/lib                 Demo data, Prisma, Sui dApp Kit setup

Prisma + SQLite
  prisma/schema.prisma    Local data model
  prisma/seed.js          Demo seed data

Sui Move
  move/sources/vibe.move
  move/sources/campaign_escrow.move
  move/sources/proof_of_spin.move
  move/sources/reputation.move
  move/tests/*.move
```

## Local Setup

```bash
npm install --cache .npm-cache
copy .env.example .env
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Open `http://localhost:3000`.

## Test Commands

```bash
npm run typecheck
npm test
npm run build
npm run move:build
npm run move:test
```

If Windows blocks npm through PowerShell execution policy, use `npm.cmd` instead of `npm`.

If the Sui CLI hits a Windows Schannel error while fetching framework dependencies, run the Move commands with Git config injected for that process:

```powershell
$env:GIT_CONFIG_COUNT='1'
$env:GIT_CONFIG_KEY_0='http.sslBackend'
$env:GIT_CONFIG_VALUE_0='openssl'
sui move build --path move
sui move test --path move
```

Current local verification in this workspace:

- `npm run typecheck`: passed.
- `npm test`: passed, 2 files / 3 tests.
- `npm run build`: passed, 36 routes generated.
- `sui move build --path move`: passed with warnings.
- `sui move test --path move`: passed, 16 tests.
- `prisma validate` and `prisma generate`: passed.
- `prisma db push`: blocked in this sandbox by a Prisma schema-engine runtime failure, despite a valid schema.

## Sui Localnet/Testnet Notes

The app is wired for Sui localnet/testnet configuration through environment variables:

- `NEXT_PUBLIC_SUI_NETWORK`
- `NEXT_PUBLIC_SUI_TESTNET_GRPC_URL`
- `NEXT_PUBLIC_SUI_LOCALNET_GRPC_URL`
- `NEXT_PUBLIC_VIBE_PACKAGE_ID`
- `NEXT_PUBLIC_VIBE_COIN_TYPE`
- `NEXT_PUBLIC_PROMO_ESCROW_ID`
- `NEXT_PUBLIC_PROOF_REGISTRY_ID`
- `NEXT_PUBLIC_REPUTATION_REGISTRY_ID`

Do not set production or mainnet IDs until the Move package has gone through security audit and legal review.

## Deployment Warning

Do not deploy this MVP unless explicitly requested. Mainnet deployment is blocked by design at this stage. Before any public launch, the project needs:

- Sui Move audit.
- Legal review for token, securities, promotion, payola, advertising, and music licensing compliance.
- Production treasury and admin custody plan.
- Real monitoring and incident response.
- Testnet transaction QA.

## Roadmap Snapshot

- 0-90 days: investor demo, localnet/testnet Move hardening, wallet transactions, admin review flows.
- 3-6 months: private beta with selected artists and DJs, richer reputation, analytics, off-chain proof storage.
- 6-12 months: audio fingerprinting, radio/club integrations, mobile apps, Sui ecosystem integrations, NFT music collectibles.
