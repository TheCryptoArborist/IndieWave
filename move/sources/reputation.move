module vibelink_sui::reputation;

use sui::event;
use sui::object::{Self, UID};
use sui::transfer;
use sui::tx_context::{Self, TxContext};

public struct ReputationRegistry has key {
    id: UID,
    admin: address,
}

public struct DJReputation has key, store {
    id: UID,
    dj: address,
    completed_campaigns: u64,
    disputed_campaigns: u64,
    artist_rating_sum: u64,
    artist_rating_count: u64,
    verification_status: u8,
    reputation_score: u64,
}

public struct ReputationCreated has copy, drop {
    reputation_id: address,
    dj: address,
}

public struct ReputationUpdated has copy, drop {
    reputation_id: address,
    dj: address,
    completed_campaigns: u64,
    disputed_campaigns: u64,
    reputation_score: u64,
}

const STATUS_UNVERIFIED: u8 = 0;
const STATUS_VERIFIED: u8 = 1;
const STATUS_SUSPENDED: u8 = 2;

const E_NOT_ADMIN: u64 = 0;
const E_RATING_OUT_OF_RANGE: u64 = 1;

fun init(ctx: &mut TxContext) {
    transfer::share_object(ReputationRegistry { id: object::new(ctx), admin: tx_context::sender(ctx) });
}

public fun create_dj_reputation(registry: &ReputationRegistry, dj: address, ctx: &mut TxContext) {
    assert!(tx_context::sender(ctx) == registry.admin, E_NOT_ADMIN);
    let reputation = DJReputation {
        id: object::new(ctx),
        dj,
        completed_campaigns: 0,
        disputed_campaigns: 0,
        artist_rating_sum: 0,
        artist_rating_count: 0,
        verification_status: STATUS_UNVERIFIED,
        reputation_score: 0,
    };
    let reputation_id = object::uid_to_address(&reputation.id);
    event::emit(ReputationCreated { reputation_id, dj });
    transfer::share_object(reputation);
}

public fun record_completed_campaign(registry: &ReputationRegistry, reputation: &mut DJReputation, rating_1_to_5: u64, ctx: &mut TxContext) {
    assert!(tx_context::sender(ctx) == registry.admin, E_NOT_ADMIN);
    assert!(rating_1_to_5 >= 1 && rating_1_to_5 <= 5, E_RATING_OUT_OF_RANGE);
    reputation.completed_campaigns = reputation.completed_campaigns + 1;
    reputation.artist_rating_sum = reputation.artist_rating_sum + rating_1_to_5;
    reputation.artist_rating_count = reputation.artist_rating_count + 1;
    recalculate(reputation);
    emit_update(reputation);
}

public fun record_dispute(registry: &ReputationRegistry, reputation: &mut DJReputation, ctx: &mut TxContext) {
    assert!(tx_context::sender(ctx) == registry.admin, E_NOT_ADMIN);
    reputation.disputed_campaigns = reputation.disputed_campaigns + 1;
    recalculate(reputation);
    emit_update(reputation);
}

public fun set_verification_status(registry: &ReputationRegistry, reputation: &mut DJReputation, status: u8, ctx: &mut TxContext) {
    assert!(tx_context::sender(ctx) == registry.admin, E_NOT_ADMIN);
    reputation.verification_status = status;
    recalculate(reputation);
    emit_update(reputation);
}

fun recalculate(reputation: &mut DJReputation) {
    let rating_score = if (reputation.artist_rating_count == 0) 0 else (reputation.artist_rating_sum * 20 / reputation.artist_rating_count);
    let completion_score = if (reputation.completed_campaigns > 50) 50 else reputation.completed_campaigns;
    let dispute_penalty = reputation.disputed_campaigns * 10;
    let verification_bonus = if (reputation.verification_status == STATUS_VERIFIED) 10 else 0;
    let raw = rating_score + completion_score + verification_bonus;
    reputation.reputation_score = if (raw > dispute_penalty) raw - dispute_penalty else 0;
}

fun emit_update(reputation: &DJReputation) {
    event::emit(ReputationUpdated {
        reputation_id: object::uid_to_address(&reputation.id),
        dj: reputation.dj,
        completed_campaigns: reputation.completed_campaigns,
        disputed_campaigns: reputation.disputed_campaigns,
        reputation_score: reputation.reputation_score,
    });
}

#[test_only]
public fun registry_for_testing(admin: address, ctx: &mut TxContext): ReputationRegistry {
    ReputationRegistry { id: object::new(ctx), admin }
}

#[test_only]
public fun reputation_for_testing(dj: address, ctx: &mut TxContext): DJReputation {
    DJReputation {
        id: object::new(ctx),
        dj,
        completed_campaigns: 0,
        disputed_campaigns: 0,
        artist_rating_sum: 0,
        artist_rating_count: 0,
        verification_status: STATUS_UNVERIFIED,
        reputation_score: 0,
    }
}

#[test_only]
public fun completed_campaigns(reputation: &DJReputation): u64 { reputation.completed_campaigns }

#[test_only]
public fun disputed_campaigns(reputation: &DJReputation): u64 { reputation.disputed_campaigns }

#[test_only]
public fun reputation_score(reputation: &DJReputation): u64 { reputation.reputation_score }

#[test_only]
public fun status_verified(): u8 { STATUS_VERIFIED }

#[test_only]
public fun status_suspended(): u8 { STATUS_SUSPENDED }

#[test_only]
public fun destroy_registry_for_testing(registry: ReputationRegistry) {
    let ReputationRegistry { id, admin: _ } = registry;
    object::delete(id);
}

#[test_only]
public fun destroy_reputation_for_testing(reputation: DJReputation) {
    let DJReputation {
        id,
        dj: _,
        completed_campaigns: _,
        disputed_campaigns: _,
        artist_rating_sum: _,
        artist_rating_count: _,
        verification_status: _,
        reputation_score: _,
    } = reputation;
    object::delete(id);
}
