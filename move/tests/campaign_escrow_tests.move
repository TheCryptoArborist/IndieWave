#[test_only]
module vibelink_sui::campaign_escrow_tests;

use std::unit_test::assert_eq;
use sui::test_scenario;
use vibelink_sui::campaign_escrow as escrow;
use vibelink_sui::vibe;

const ADMIN: address = @0xAD;
const ARTIST: address = @0xA11CE;
const DJ: address = @0xB0B;
const OTHER_DJ: address = @0xCAFE;
const TREASURY: address = @0xFEED;

fun active_config(ctx: &mut tx_context::TxContext): escrow::Config {
    escrow::config_for_testing(ADMIN, TREASURY, 250, false, ctx)
}

fun funded_campaign(scenario: &mut test_scenario::Scenario): (escrow::Config, escrow::Campaign) {
    let config = active_config(scenario.ctx());
    let mut campaign = escrow::campaign_for_testing(&config, ARTIST, DJ, 100, scenario.ctx());
    let payment = vibe::mint_for_testing(100_000, scenario.ctx());
    escrow::fund_campaign(&mut campaign, payment, scenario.ctx());
    (config, campaign)
}

#[test]
fun test_campaign_create_fund_accept_proof_approval_and_payout() {
    let mut scenario = test_scenario::begin(ARTIST);
    let (config, mut campaign) = funded_campaign(&mut scenario);

    assert_eq!(escrow::campaign_status(&campaign), escrow::status_funded());
    assert_eq!(escrow::campaign_funds_value(&campaign), 100_000);

    scenario.next_tx(DJ);
    escrow::accept_campaign(&config, &mut campaign, scenario.ctx());
    assert_eq!(escrow::campaign_status(&campaign), escrow::status_accepted());

    escrow::submit_proof(&config, &mut campaign, b"https://proof.example.local/campaign-1", scenario.ctx());
    assert_eq!(escrow::campaign_status(&campaign), escrow::status_proof_submitted());
    assert!(escrow::proof_is_some(&campaign));

    scenario.next_tx(ARTIST);
    escrow::approve_and_release(&config, &mut campaign, scenario.ctx());
    assert_eq!(escrow::campaign_status(&campaign), escrow::status_paid());
    assert_eq!(escrow::campaign_funds_value(&campaign), 0);

    escrow::destroy_campaign_for_testing(campaign);
    escrow::destroy_config_for_testing(config);
    scenario.end();
}

#[test]
fun test_refund_path_returns_funds_and_blocks_payout_state() {
    let mut scenario = test_scenario::begin(ARTIST);
    let (config, mut campaign) = funded_campaign(&mut scenario);

    escrow::refund_campaign(&config, &mut campaign, scenario.ctx());
    assert_eq!(escrow::campaign_status(&campaign), escrow::status_refunded());
    assert_eq!(escrow::campaign_funds_value(&campaign), 0);

    escrow::destroy_campaign_for_testing(campaign);
    escrow::destroy_config_for_testing(config);
    scenario.end();
}

#[test]
fun test_dispute_and_admin_refund_path() {
    let mut scenario = test_scenario::begin(ARTIST);
    let (config, mut campaign) = funded_campaign(&mut scenario);

    scenario.next_tx(DJ);
    escrow::accept_campaign(&config, &mut campaign, scenario.ctx());
    escrow::dispute_campaign(&mut campaign, scenario.ctx());
    assert_eq!(escrow::campaign_status(&campaign), escrow::status_disputed());

    scenario.next_tx(ADMIN);
    escrow::refund_campaign(&config, &mut campaign, scenario.ctx());
    assert_eq!(escrow::campaign_status(&campaign), escrow::status_refunded());
    assert_eq!(escrow::campaign_funds_value(&campaign), 0);

    escrow::destroy_campaign_for_testing(campaign);
    escrow::destroy_config_for_testing(config);
    scenario.end();
}

#[test]
fun test_cancel_before_acceptance_refunds_funded_campaign() {
    let mut scenario = test_scenario::begin(ARTIST);
    let (config, mut campaign) = funded_campaign(&mut scenario);

    escrow::cancel_before_acceptance(&mut campaign, scenario.ctx());
    assert_eq!(escrow::campaign_status(&campaign), escrow::status_cancelled());
    assert_eq!(escrow::campaign_funds_value(&campaign), 0);

    escrow::destroy_campaign_for_testing(campaign);
    escrow::destroy_config_for_testing(config);
    scenario.end();
}

#[test]
fun test_admin_fee_and_pause_controls() {
    let mut scenario = test_scenario::begin(ADMIN);
    let mut config = active_config(scenario.ctx());
    let cap = escrow::admin_cap_for_testing(scenario.ctx());

    escrow::set_platform_fee(&cap, &mut config, 375, scenario.ctx());
    assert_eq!(escrow::config_fee_bps(&config), 375);

    escrow::set_paused(&cap, &mut config, true, scenario.ctx());
    assert!(escrow::config_paused(&config));

    escrow::destroy_admin_cap_for_testing(cap);
    escrow::destroy_config_for_testing(config);
    scenario.end();
}

#[test]
#[expected_failure(abort_code = 2)]
fun test_unauthorized_artist_funding_fails() {
    let mut scenario = test_scenario::begin(OTHER_DJ);
    let config = active_config(scenario.ctx());
    let mut campaign = escrow::campaign_for_testing(&config, ARTIST, DJ, 100, scenario.ctx());
    let payment = vibe::mint_for_testing(50_000, scenario.ctx());
    escrow::fund_campaign(&mut campaign, payment, scenario.ctx());
    abort 999
}

#[test]
#[expected_failure(abort_code = 3)]
fun test_unassigned_dj_acceptance_fails() {
    let mut scenario = test_scenario::begin(ARTIST);
    let (config, mut campaign) = funded_campaign(&mut scenario);
    scenario.next_tx(OTHER_DJ);
    escrow::accept_campaign(&config, &mut campaign, scenario.ctx());
    abort 999
}

#[test]
#[expected_failure(abort_code = 4)]
fun test_double_payout_prevention() {
    let mut scenario = test_scenario::begin(ARTIST);
    let (config, mut campaign) = funded_campaign(&mut scenario);
    scenario.next_tx(DJ);
    escrow::accept_campaign(&config, &mut campaign, scenario.ctx());
    escrow::submit_proof(&config, &mut campaign, b"https://proof.example.local/campaign-1", scenario.ctx());
    scenario.next_tx(ARTIST);
    escrow::approve_and_release(&config, &mut campaign, scenario.ctx());
    escrow::approve_and_release(&config, &mut campaign, scenario.ctx());
    abort 999
}

#[test]
#[expected_failure(abort_code = 4)]
fun test_proof_cannot_be_changed_after_submission() {
    let mut scenario = test_scenario::begin(ARTIST);
    let (config, mut campaign) = funded_campaign(&mut scenario);
    scenario.next_tx(DJ);
    escrow::accept_campaign(&config, &mut campaign, scenario.ctx());
    escrow::submit_proof(&config, &mut campaign, b"https://proof.example.local/one", scenario.ctx());
    escrow::submit_proof(&config, &mut campaign, b"https://proof.example.local/two", scenario.ctx());
    abort 999
}

#[test]
#[expected_failure(abort_code = 5)]
fun test_platform_fee_cap_is_enforced() {
    let mut scenario = test_scenario::begin(ADMIN);
    let mut config = active_config(scenario.ctx());
    let cap = escrow::admin_cap_for_testing(scenario.ctx());
    escrow::set_platform_fee(&cap, &mut config, 501, scenario.ctx());
    abort 999
}

#[test]
#[expected_failure(abort_code = 0)]
fun test_paused_contract_blocks_acceptance() {
    let mut scenario = test_scenario::begin(ARTIST);
    let config = escrow::config_for_testing(ADMIN, TREASURY, 250, true, scenario.ctx());
    let mut campaign = escrow::campaign_for_testing(&config, ARTIST, DJ, 100, scenario.ctx());
    let payment = vibe::mint_for_testing(100_000, scenario.ctx());
    escrow::fund_campaign(&mut campaign, payment, scenario.ctx());
    scenario.next_tx(DJ);
    escrow::accept_campaign(&config, &mut campaign, scenario.ctx());
    abort 999
}
