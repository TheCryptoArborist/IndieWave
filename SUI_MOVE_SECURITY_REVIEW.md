# Sui Move Security Review

This is an initial self-review for a local/testnet MVP. It is not a substitute for an independent audit.

## Security Assumptions

- The package is localnet/testnet only.
- No real private keys are used.
- No real treasury keys are used.
- VIBE is a utility/payment coin for demo flows.
- Proof of Spin(TM) stores only off-chain metadata references on-chain.

## Object Ownership Review

- `VIBE` TreasuryCap is transferred to the publisher on initialization.
- `Campaign` objects are shared because artist, DJ, and admin need to interact with the same campaign state.
- `Config`, `ProofRecord`, `Registry`, and `DJReputation` are shared where multi-party access is required.
- `AdminCap` is owned and required for platform fee, treasury, and pause changes.

## Shared Object Review

Shared campaign objects are guarded by state checks and address checks:

- Only the artist can fund or cancel a campaign.
- Only the assigned DJ can accept and submit proof.
- Only the artist or admin can approve/release payout.
- Only artist, accepted DJ, or admin-triggered refund paths can move a campaign into exception handling.

## Capability Review

- `AdminCap` gates platform fee changes, treasury updates, and pause controls.
- `TreasuryCap<VIBE>` gates minting and burning.
- Mainnet readiness requires a written custody policy for both capabilities.

## Access-Control Risks

- Public and entry functions are not assumed safe by default.
- Shared object functions must be reviewed for every state transition.
- Admin controls are powerful and must not be held by a single hot wallet in production.
- Treasury address changes must be monitored.

## Known Limitations

- Escrow code is an MVP scaffold and has not been audited.
- Test coverage is not exhaustive.
- The current VIBE module uses `coin::create_currency`, which the Sui compiler now warns is deprecated in favor of `coin_registry::new_currency_with_otw`.
- The escrow currently stores `Coin<VIBE>` in the campaign object for implementation clarity; Sui lint recommends `Balance<VIBE>` for better storage efficiency.
- `cancel_before_acceptance` directly transfers refunds to the sender; Sui lint recommends returning objects for better PTB composability.
- Expiration logic is epoch-based scaffolding and needs deeper policy design.
- Dispute resolution is basic.
- Proof verification is metadata-only and does not validate real audio.
- Reputation is a placeholder and should be derived from verified campaign history.

## Risks Addressed

- Double payout prevention through terminal paid/refunded/cancelled/disputed states.
- Proof substitution prevention after submission.
- Platform fee cap.
- Event emissions for major actions.
- Emergency pause pattern.
- Treasury fee routing.
- Unauthorized artist/DJ/admin action checks.

## Before Mainnet

- Independent Sui Move audit.
- Formal threat model.
- Capability custody review.
- Treasury multisig.
- Upgrade/governance policy.
- Legal review for token, payola, advertising, radio promotion, and music licensing.
- Public testnet campaign trial.
