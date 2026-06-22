# Tokenomics

## VIBE Utility

VibeChain / VIBE is framed as a utility coin for VibeLink:

- Artist campaign funding.
- DJ payout settlement.
- Platform fee accounting.
- Future access to campaign analytics, verification tools, and marketplace functions.

VIBE should not be marketed as an investment, passive-income product, or profit opportunity.

## Sui Coin Design

- Coin name: VibeChain.
- Symbol: VIBE.
- Decimals: 6.
- Testnet/demo initial supply: 1,000,000,000 VIBE.
- The Move module mints the initial demo supply at package initialization.
- Admin minting exists for testnet/demo through TreasuryCap custody.
- Mainnet launch should disable, burn, or governance-lock the TreasuryCap after legal and security review.

## Draft Allocation Model

This is a planning draft only:

- 40% ecosystem rewards, campaign liquidity, and marketplace operations.
- 20% artist/DJ growth incentives.
- 15% treasury and reserves.
- 10% team and contributors with vesting.
- 10% strategic partners and integrations.
- 5% community grants and pilots.

Do not treat this as a finalized public-sale allocation.

## Platform Fee Model

The MVP escrow module uses basis points for platform fees. The default demo fee is 2.5%, and the configured maximum is 5%.

Fee flow:

1. Artist funds campaign in VIBE.
2. VIBE is held in campaign escrow.
3. Artist/admin approves verified proof.
4. Platform fee routes to treasury.
5. Net payout routes to the DJ.

## Treasury Concept

The treasury address must be controlled by a secure custody process. For MVP/demo, it is only an environment variable or test address. Production requires multisig or institutional custody design.

## Compliance Disclaimer

This is not legal advice. Token design must be reviewed by a crypto/securities attorney before public sale or mainnet launch. VIBE should be treated as a utility token for platform access and payments, not marketed as an investment. Do not promise profits, passive income, or appreciation.
