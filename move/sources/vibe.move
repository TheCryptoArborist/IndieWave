module vibelink_sui::vibe;

use std::option;
use sui::coin::{Self, Coin, TreasuryCap};
use sui::event;
use sui::transfer;
use sui::tx_context::{Self, TxContext};

/// VibeChain coin witness. The publisher receives the TreasuryCap at package initialization.
public struct VIBE has drop {}

public struct MintEvent has copy, drop {
    recipient: address,
    amount: u64,
}

public struct BurnEvent has copy, drop {
    amount: u64,
}

const DECIMALS: u8 = 6;
const INITIAL_SUPPLY: u64 = 1_000_000_000_000_000;

fun init(witness: VIBE, ctx: &mut TxContext) {
    let (mut treasury_cap, metadata) = coin::create_currency(
        witness,
        DECIMALS,
        b"VIBE",
        b"VibeChain",
        b"VIBE is the local/testnet utility coin for VibeLink demo payments.",
        option::none(),
        ctx,
    );
    let initial = coin::mint(&mut treasury_cap, INITIAL_SUPPLY, ctx);
    let publisher = tx_context::sender(ctx);
    event::emit(MintEvent { recipient: publisher, amount: INITIAL_SUPPLY });
    transfer::public_transfer(initial, publisher);
    transfer::public_freeze_object(metadata);
    transfer::public_transfer(treasury_cap, publisher);
}

/// Testnet/admin minting is intentionally constrained by TreasuryCap custody.
/// Mainnet launch should disable, burn, or governance-lock this cap after legal/security review.
public fun mint(cap: &mut TreasuryCap<VIBE>, amount: u64, recipient: address, ctx: &mut TxContext) {
    let minted = coin::mint(cap, amount, ctx);
    event::emit(MintEvent { recipient, amount });
    transfer::public_transfer(minted, recipient);
}

public fun burn(cap: &mut TreasuryCap<VIBE>, coin: Coin<VIBE>) {
    let amount = coin::value(&coin);
    coin::burn(cap, coin);
    event::emit(BurnEvent { amount });
}

#[test_only]
public fun mint_for_testing(amount: u64, ctx: &mut TxContext): Coin<VIBE> {
    coin::mint_for_testing<VIBE>(amount, ctx)
}
