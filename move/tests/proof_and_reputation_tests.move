#[test_only]
module vibelink_sui::proof_and_reputation_tests;

use std::unit_test::assert_eq;
use sui::test_scenario;
use vibelink_sui::proof_of_spin;
use vibelink_sui::reputation;

const ADMIN: address = @0xAD;
const ARTIST: address = @0xA11CE;
const DJ: address = @0xB0B;
const STRANGER: address = @0xCAFE;
const CAMPAIGN_ID: address = @0xCA11;

#[test]
fun test_proof_registry_verification_flow() {
    let mut scenario = test_scenario::begin(DJ);
    let registry = proof_of_spin::registry_for_testing(ADMIN, scenario.ctx());
    let mut proof = proof_of_spin::proof_for_testing(
        CAMPAIGN_ID,
        DJ,
        ARTIST,
        b"https://proof.example.local/campaign-1",
        1_765_000_000_000,
        scenario.ctx(),
    );

    assert_eq!(proof_of_spin::proof_status(&proof), proof_of_spin::status_pending());

    scenario.next_tx(ARTIST);
    proof_of_spin::verify_proof(&registry, &mut proof, proof_of_spin::status_verified(), scenario.ctx());
    assert_eq!(proof_of_spin::proof_status(&proof), proof_of_spin::status_verified());
    assert!(proof_of_spin::proof_has_verifier(&proof));

    proof_of_spin::destroy_proof_for_testing(proof);
    proof_of_spin::destroy_registry_for_testing(registry);
    scenario.end();
}

#[test]
#[expected_failure(abort_code = 0)]
fun test_stranger_cannot_verify_proof() {
    let mut scenario = test_scenario::begin(DJ);
    let registry = proof_of_spin::registry_for_testing(ADMIN, scenario.ctx());
    let mut proof = proof_of_spin::proof_for_testing(
        CAMPAIGN_ID,
        DJ,
        ARTIST,
        b"https://proof.example.local/campaign-1",
        1_765_000_000_000,
        scenario.ctx(),
    );
    scenario.next_tx(STRANGER);
    proof_of_spin::verify_proof(&registry, &mut proof, proof_of_spin::status_verified(), scenario.ctx());
    abort 999
}

#[test]
fun test_reputation_updates_for_completion_and_dispute() {
    let mut scenario = test_scenario::begin(ADMIN);
    let registry = reputation::registry_for_testing(ADMIN, scenario.ctx());
    let mut record = reputation::reputation_for_testing(DJ, scenario.ctx());

    reputation::set_verification_status(&registry, &mut record, reputation::status_verified(), scenario.ctx());
    reputation::record_completed_campaign(&registry, &mut record, 5, scenario.ctx());
    reputation::record_dispute(&registry, &mut record, scenario.ctx());

    assert_eq!(reputation::completed_campaigns(&record), 1);
    assert_eq!(reputation::disputed_campaigns(&record), 1);
    assert!(reputation::reputation_score(&record) > 0);

    reputation::destroy_reputation_for_testing(record);
    reputation::destroy_registry_for_testing(registry);
    scenario.end();
}

#[test]
#[expected_failure(abort_code = 0)]
fun test_only_admin_can_update_reputation() {
    let mut scenario = test_scenario::begin(ADMIN);
    let registry = reputation::registry_for_testing(ADMIN, scenario.ctx());
    let mut record = reputation::reputation_for_testing(DJ, scenario.ctx());
    scenario.next_tx(STRANGER);
    reputation::record_completed_campaign(&registry, &mut record, 5, scenario.ctx());
    abort 999
}

#[test]
#[expected_failure(abort_code = 1)]
fun test_rating_bounds_are_enforced() {
    let mut scenario = test_scenario::begin(ADMIN);
    let registry = reputation::registry_for_testing(ADMIN, scenario.ctx());
    let mut record = reputation::reputation_for_testing(DJ, scenario.ctx());
    reputation::record_completed_campaign(&registry, &mut record, 6, scenario.ctx());
    abort 999
}
