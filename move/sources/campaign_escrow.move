module vibelink_sui::campaign_escrow;

use std::option::{Self, Option};
use sui::coin::{Self, Coin};
use sui::event;
use sui::object::{Self, UID};
use sui::transfer;
use sui::tx_context::{Self, TxContext};
use vibelink_sui::vibe::VIBE;

public struct AdminCap has key, store {
    id: UID,
}

public struct Config has key {
    id: UID,
    admin: address,
    treasury: address,
    platform_fee_bps: u64,
    paused: bool,
}

public struct Campaign has key, store {
    id: UID,
    artist: address,
    assigned_dj: address,
    accepted_dj: Option<address>,
    track_title: vector<u8>,
    track_hash: vector<u8>,
    genre: vector<u8>,
    target_location: vector<u8>,
    proof_requirements: vector<u8>,
    proof_uri: Option<vector<u8>>,
    funds: Coin<VIBE>,
    funded_amount: u64,
    platform_fee_bps: u64,
    status: u8,
    created_epoch: u64,
    expiration_epoch: u64,
}

public struct CampaignCreated has copy, drop {
    campaign_id: address,
    artist: address,
    assigned_dj: address,
    expiration_epoch: u64,
}

public struct CampaignFunded has copy, drop {
    campaign_id: address,
    artist: address,
    amount: u64,
}

public struct CampaignAccepted has copy, drop {
    campaign_id: address,
    dj: address,
}

public struct ProofSubmitted has copy, drop {
    campaign_id: address,
    dj: address,
}

public struct CampaignApproved has copy, drop {
    campaign_id: address,
    verifier: address,
}

public struct PayoutReleased has copy, drop {
    campaign_id: address,
    dj: address,
    payout: u64,
    platform_fee: u64,
    treasury: address,
}

public struct CampaignRefunded has copy, drop {
    campaign_id: address,
    artist: address,
    amount: u64,
}

public struct CampaignDisputed has copy, drop {
    campaign_id: address,
    reporter: address,
}

public struct CampaignCancelled has copy, drop {
    campaign_id: address,
    artist: address,
}

public struct ConfigUpdated has copy, drop {
    admin: address,
    treasury: address,
    platform_fee_bps: u64,
    paused: bool,
}

const STATUS_CREATED: u8 = 0;
const STATUS_FUNDED: u8 = 1;
const STATUS_ACCEPTED: u8 = 2;
const STATUS_PROOF_SUBMITTED: u8 = 3;
const STATUS_APPROVED: u8 = 4;
const STATUS_PAID: u8 = 5;
const STATUS_REFUNDED: u8 = 6;
const STATUS_DISPUTED: u8 = 7;
const STATUS_CANCELLED: u8 = 8;

const MAX_PLATFORM_FEE_BPS: u64 = 500;

const E_PAUSED: u64 = 0;
const E_NOT_ADMIN: u64 = 1;
const E_NOT_ARTIST: u64 = 2;
const E_NOT_ASSIGNED_DJ: u64 = 3;
const E_INVALID_STATE: u64 = 4;
const E_FEE_TOO_HIGH: u64 = 5;
const E_EMPTY_PAYMENT: u64 = 6;
const E_UNAUTHORIZED_VERIFIER: u64 = 7;
const E_PROOF_LOCKED: u64 = 8;

fun init(ctx: &mut TxContext) {
    let admin = tx_context::sender(ctx);
    transfer::transfer(AdminCap { id: object::new(ctx) }, admin);
    transfer::share_object(Config {
        id: object::new(ctx),
        admin,
        treasury: admin,
        platform_fee_bps: 250,
        paused: false,
    });
}

public fun status_created(): u8 { STATUS_CREATED }
public fun status_funded(): u8 { STATUS_FUNDED }
public fun status_accepted(): u8 { STATUS_ACCEPTED }
public fun status_proof_submitted(): u8 { STATUS_PROOF_SUBMITTED }
public fun status_approved(): u8 { STATUS_APPROVED }
public fun status_paid(): u8 { STATUS_PAID }
public fun status_refunded(): u8 { STATUS_REFUNDED }
public fun status_disputed(): u8 { STATUS_DISPUTED }
public fun status_cancelled(): u8 { STATUS_CANCELLED }

public fun create_campaign(
    config: &Config,
    assigned_dj: address,
    track_title: vector<u8>,
    track_hash: vector<u8>,
    genre: vector<u8>,
    target_location: vector<u8>,
    proof_requirements: vector<u8>,
    expiration_epoch: u64,
    ctx: &mut TxContext,
) {
    assert!(!config.paused, E_PAUSED);
    let artist = tx_context::sender(ctx);
    let campaign = Campaign {
        id: object::new(ctx),
        artist,
        assigned_dj,
        accepted_dj: option::none(),
        track_title,
        track_hash,
        genre,
        target_location,
        proof_requirements,
        proof_uri: option::none(),
        funds: coin::zero<VIBE>(ctx),
        funded_amount: 0,
        platform_fee_bps: config.platform_fee_bps,
        status: STATUS_CREATED,
        created_epoch: tx_context::epoch(ctx),
        expiration_epoch,
    };
    let campaign_id = object::uid_to_address(&campaign.id);
    event::emit(CampaignCreated { campaign_id, artist, assigned_dj, expiration_epoch });
    transfer::share_object(campaign);
}

public fun fund_campaign(campaign: &mut Campaign, payment: Coin<VIBE>, ctx: &mut TxContext) {
    let sender = tx_context::sender(ctx);
    assert!(sender == campaign.artist, E_NOT_ARTIST);
    assert!(campaign.status == STATUS_CREATED, E_INVALID_STATE);
    let amount = coin::value(&payment);
    assert!(amount > 0, E_EMPTY_PAYMENT);
    campaign.funded_amount = amount;
    campaign.status = STATUS_FUNDED;
    coin::join(&mut campaign.funds, payment);
    event::emit(CampaignFunded {
        campaign_id: object::uid_to_address(&campaign.id),
        artist: sender,
        amount,
    });
}

public fun accept_campaign(config: &Config, campaign: &mut Campaign, ctx: &mut TxContext) {
    assert!(!config.paused, E_PAUSED);
    let sender = tx_context::sender(ctx);
    assert!(sender == campaign.assigned_dj, E_NOT_ASSIGNED_DJ);
    assert!(campaign.status == STATUS_FUNDED, E_INVALID_STATE);
    campaign.accepted_dj = option::some(sender);
    campaign.status = STATUS_ACCEPTED;
    event::emit(CampaignAccepted { campaign_id: object::uid_to_address(&campaign.id), dj: sender });
}

public fun submit_proof(config: &Config, campaign: &mut Campaign, proof_uri: vector<u8>, ctx: &mut TxContext) {
    assert!(!config.paused, E_PAUSED);
    let sender = tx_context::sender(ctx);
    assert!(campaign.status == STATUS_ACCEPTED, E_INVALID_STATE);
    assert!(option::contains(&campaign.accepted_dj, &sender), E_NOT_ASSIGNED_DJ);
    assert!(option::is_none(&campaign.proof_uri), E_PROOF_LOCKED);
    campaign.proof_uri = option::some(proof_uri);
    campaign.status = STATUS_PROOF_SUBMITTED;
    event::emit(ProofSubmitted { campaign_id: object::uid_to_address(&campaign.id), dj: sender });
}

public fun approve_and_release(config: &Config, campaign: &mut Campaign, ctx: &mut TxContext) {
    assert!(!config.paused, E_PAUSED);
    let sender = tx_context::sender(ctx);
    assert!(sender == campaign.artist || sender == config.admin, E_UNAUTHORIZED_VERIFIER);
    assert!(campaign.status == STATUS_PROOF_SUBMITTED, E_INVALID_STATE);
    let dj = *option::borrow(&campaign.accepted_dj);
    campaign.status = STATUS_APPROVED;
    let amount = coin::value(&campaign.funds);
    let fee = amount * campaign.platform_fee_bps / 10_000;
    let payout_amount = amount - fee;
    if (fee > 0) {
        let fee_coin = coin::split(&mut campaign.funds, fee, ctx);
        transfer::public_transfer(fee_coin, config.treasury);
    };
    let payout = coin::split(&mut campaign.funds, payout_amount, ctx);
    transfer::public_transfer(payout, dj);
    campaign.status = STATUS_PAID;
    event::emit(CampaignApproved { campaign_id: object::uid_to_address(&campaign.id), verifier: sender });
    event::emit(PayoutReleased {
        campaign_id: object::uid_to_address(&campaign.id),
        dj,
        payout: payout_amount,
        platform_fee: fee,
        treasury: config.treasury,
    });
}

public fun refund_campaign(config: &Config, campaign: &mut Campaign, ctx: &mut TxContext) {
    let sender = tx_context::sender(ctx);
    assert!(sender == campaign.artist || sender == config.admin, E_UNAUTHORIZED_VERIFIER);
    assert!(
        campaign.status == STATUS_FUNDED ||
        campaign.status == STATUS_ACCEPTED ||
        campaign.status == STATUS_DISPUTED,
        E_INVALID_STATE,
    );
    let amount = coin::value(&campaign.funds);
    let refund = coin::split(&mut campaign.funds, amount, ctx);
    transfer::public_transfer(refund, campaign.artist);
    campaign.status = STATUS_REFUNDED;
    event::emit(CampaignRefunded {
        campaign_id: object::uid_to_address(&campaign.id),
        artist: campaign.artist,
        amount,
    });
}

public fun cancel_before_acceptance(campaign: &mut Campaign, ctx: &mut TxContext) {
    let sender = tx_context::sender(ctx);
    assert!(sender == campaign.artist, E_NOT_ARTIST);
    assert!(campaign.status == STATUS_CREATED || campaign.status == STATUS_FUNDED, E_INVALID_STATE);
    let amount = coin::value(&campaign.funds);
    if (amount > 0) {
        let refund = coin::split(&mut campaign.funds, amount, ctx);
        transfer::public_transfer(refund, sender);
    };
    campaign.status = STATUS_CANCELLED;
    event::emit(CampaignCancelled { campaign_id: object::uid_to_address(&campaign.id), artist: sender });
}

public fun dispute_campaign(campaign: &mut Campaign, ctx: &mut TxContext) {
    let sender = tx_context::sender(ctx);
    let is_dj = option::contains(&campaign.accepted_dj, &sender);
    assert!(sender == campaign.artist || is_dj, E_UNAUTHORIZED_VERIFIER);
    assert!(
        campaign.status == STATUS_ACCEPTED ||
        campaign.status == STATUS_PROOF_SUBMITTED,
        E_INVALID_STATE,
    );
    campaign.status = STATUS_DISPUTED;
    event::emit(CampaignDisputed { campaign_id: object::uid_to_address(&campaign.id), reporter: sender });
}

public fun set_platform_fee(cap: &AdminCap, config: &mut Config, fee_bps: u64, ctx: &mut TxContext) {
    assert_admin(cap, config, ctx);
    assert!(fee_bps <= MAX_PLATFORM_FEE_BPS, E_FEE_TOO_HIGH);
    config.platform_fee_bps = fee_bps;
    event::emit(ConfigUpdated { admin: config.admin, treasury: config.treasury, platform_fee_bps: fee_bps, paused: config.paused });
}

public fun set_treasury(cap: &AdminCap, config: &mut Config, treasury: address, ctx: &mut TxContext) {
    assert_admin(cap, config, ctx);
    config.treasury = treasury;
    event::emit(ConfigUpdated { admin: config.admin, treasury, platform_fee_bps: config.platform_fee_bps, paused: config.paused });
}

public fun set_paused(cap: &AdminCap, config: &mut Config, paused: bool, ctx: &mut TxContext) {
    assert_admin(cap, config, ctx);
    config.paused = paused;
    event::emit(ConfigUpdated { admin: config.admin, treasury: config.treasury, platform_fee_bps: config.platform_fee_bps, paused });
}

fun assert_admin(_cap: &AdminCap, config: &Config, ctx: &TxContext) {
    assert!(tx_context::sender(ctx) == config.admin, E_NOT_ADMIN);
}

#[test_only]
public fun config_for_testing(admin: address, treasury: address, platform_fee_bps: u64, paused: bool, ctx: &mut TxContext): Config {
    Config {
        id: object::new(ctx),
        admin,
        treasury,
        platform_fee_bps,
        paused,
    }
}

#[test_only]
public fun admin_cap_for_testing(ctx: &mut TxContext): AdminCap {
    AdminCap { id: object::new(ctx) }
}

#[test_only]
public fun campaign_for_testing(
    config: &Config,
    artist: address,
    assigned_dj: address,
    expiration_epoch: u64,
    ctx: &mut TxContext,
): Campaign {
    Campaign {
        id: object::new(ctx),
        artist,
        assigned_dj,
        accepted_dj: option::none(),
        track_title: b"Signal Bloom",
        track_hash: b"mock-track-hash",
        genre: b"Hip-Hop",
        target_location: b"Atlanta, GA",
        proof_requirements: b"timestamp, venue, proof uri",
        proof_uri: option::none(),
        funds: coin::zero<VIBE>(ctx),
        funded_amount: 0,
        platform_fee_bps: config.platform_fee_bps,
        status: STATUS_CREATED,
        created_epoch: tx_context::epoch(ctx),
        expiration_epoch,
    }
}

#[test_only]
public fun campaign_status(campaign: &Campaign): u8 {
    campaign.status
}

#[test_only]
public fun campaign_funds_value(campaign: &Campaign): u64 {
    coin::value(&campaign.funds)
}

#[test_only]
public fun proof_is_some(campaign: &Campaign): bool {
    option::is_some(&campaign.proof_uri)
}

#[test_only]
public fun config_fee_bps(config: &Config): u64 {
    config.platform_fee_bps
}

#[test_only]
public fun config_paused(config: &Config): bool {
    config.paused
}

#[test_only]
public fun destroy_campaign_for_testing(campaign: Campaign) {
    let Campaign {
        id,
        artist: _,
        assigned_dj: _,
        accepted_dj: _,
        track_title: _,
        track_hash: _,
        genre: _,
        target_location: _,
        proof_requirements: _,
        proof_uri: _,
        funds,
        funded_amount: _,
        platform_fee_bps: _,
        status: _,
        created_epoch: _,
        expiration_epoch: _,
    } = campaign;
    coin::destroy_zero(funds);
    object::delete(id);
}

#[test_only]
public fun destroy_config_for_testing(config: Config) {
    let Config { id, admin: _, treasury: _, platform_fee_bps: _, paused: _ } = config;
    object::delete(id);
}

#[test_only]
public fun destroy_admin_cap_for_testing(cap: AdminCap) {
    let AdminCap { id } = cap;
    object::delete(id);
}
