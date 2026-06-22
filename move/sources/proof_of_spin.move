module vibelink_sui::proof_of_spin;

use std::option::{Self, Option};
use sui::event;
use sui::object::{Self, UID};
use sui::transfer;
use sui::tx_context::{Self, TxContext};

public struct Registry has key {
    id: UID,
    admin: address,
}

public struct ProofRecord has key, store {
    id: UID,
    campaign_id: address,
    dj: address,
    artist: address,
    track_title_or_hash: vector<u8>,
    proof_uri: vector<u8>,
    timestamp_ms: u64,
    status: u8,
    verifier: Option<address>,
}

public struct ProofRecorded has copy, drop {
    proof_id: address,
    campaign_id: address,
    dj: address,
    artist: address,
}

public struct ProofVerified has copy, drop {
    proof_id: address,
    verifier: address,
    status: u8,
}

const STATUS_PENDING: u8 = 0;
const STATUS_VERIFIED: u8 = 1;
const STATUS_REJECTED: u8 = 2;
const STATUS_DISPUTED: u8 = 3;

const E_NOT_PARTICIPANT_OR_ADMIN: u64 = 0;
const E_ALREADY_FINAL: u64 = 1;

fun init(ctx: &mut TxContext) {
    transfer::share_object(Registry { id: object::new(ctx), admin: tx_context::sender(ctx) });
}

public fun record_proof(
    _registry: &Registry,
    campaign_id: address,
    artist: address,
    track_title_or_hash: vector<u8>,
    proof_uri: vector<u8>,
    timestamp_ms: u64,
    ctx: &mut TxContext,
) {
    let dj = tx_context::sender(ctx);
    let proof = ProofRecord {
        id: object::new(ctx),
        campaign_id,
        dj,
        artist,
        track_title_or_hash,
        proof_uri,
        timestamp_ms,
        status: STATUS_PENDING,
        verifier: option::none(),
    };
    let proof_id = object::uid_to_address(&proof.id);
    event::emit(ProofRecorded { proof_id, campaign_id, dj, artist });
    transfer::share_object(proof);
}

public fun verify_proof(registry: &Registry, proof: &mut ProofRecord, status: u8, ctx: &mut TxContext) {
    let sender = tx_context::sender(ctx);
    assert!(sender == proof.artist || sender == registry.admin, E_NOT_PARTICIPANT_OR_ADMIN);
    assert!(proof.status == STATUS_PENDING || proof.status == STATUS_DISPUTED, E_ALREADY_FINAL);
    proof.status = status;
    proof.verifier = option::some(sender);
    event::emit(ProofVerified { proof_id: object::uid_to_address(&proof.id), verifier: sender, status });
}

#[test_only]
public fun registry_for_testing(admin: address, ctx: &mut TxContext): Registry {
    Registry { id: object::new(ctx), admin }
}

#[test_only]
public fun proof_for_testing(
    campaign_id: address,
    dj: address,
    artist: address,
    proof_uri: vector<u8>,
    timestamp_ms: u64,
    ctx: &mut TxContext,
): ProofRecord {
    ProofRecord {
        id: object::new(ctx),
        campaign_id,
        dj,
        artist,
        track_title_or_hash: b"Signal Bloom",
        proof_uri,
        timestamp_ms,
        status: STATUS_PENDING,
        verifier: option::none(),
    }
}

#[test_only]
public fun status_pending(): u8 { STATUS_PENDING }

#[test_only]
public fun status_verified(): u8 { STATUS_VERIFIED }

#[test_only]
public fun status_rejected(): u8 { STATUS_REJECTED }

#[test_only]
public fun status_disputed(): u8 { STATUS_DISPUTED }

#[test_only]
public fun proof_status(proof: &ProofRecord): u8 { proof.status }

#[test_only]
public fun proof_has_verifier(proof: &ProofRecord): bool { option::is_some(&proof.verifier) }

#[test_only]
public fun destroy_registry_for_testing(registry: Registry) {
    let Registry { id, admin: _ } = registry;
    object::delete(id);
}

#[test_only]
public fun destroy_proof_for_testing(proof: ProofRecord) {
    let ProofRecord {
        id,
        campaign_id: _,
        dj: _,
        artist: _,
        track_title_or_hash: _,
        proof_uri: _,
        timestamp_ms: _,
        status: _,
        verifier: _,
    } = proof;
    object::delete(id);
}
