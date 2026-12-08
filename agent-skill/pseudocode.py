"""P-61 workflow for a human-reviewed REST/JSON test-case generator.

The collaborators define interfaces for a reader, designer, validator, reviewer,
fixture catalog and exporter. The generator prepares cases and export drafts.
The tester controls approvals and any trial run in a test environment.
"""


def generate_suite(endpoint, sources, samples, fixtures, collaborators):
    """Return a review package and export only the Postman cases that pass review."""
    reader = collaborators.reader
    reviewer = collaborators.reviewer
    designer = collaborators.designer
    validator = collaborators.validator
    fixture_catalog = collaborators.fixture_catalog
    exporter = collaborators.exporter

    # P-10: Trace requirements and let the tester confirm the scope and inputs.
    contract = reader.extract_requirements(endpoint, sources)
    if not reviewer.confirm_contract(contract, fixtures):
        return exporter.write_pending(endpoint, contract)

    # P-11–P-14: Model the contract and review the evidence proposed as baseline.
    model = designer.build_model(
        contract,
        techniques=(
            "EP", "BVA", "decision tables", "state transitions",
            "defensive security checks", "schema",
        ),
    )
    observations = reader.read_redacted_responses(samples)
    baseline = reviewer.confirm_baseline(model.schema_constraints, observations)

    # P-15–P-16: Build candidates, check provenance and trace coverage.
    candidates = designer.propose_cases(model, baseline)
    checks = validator.check_candidates(candidates, contract)
    cases = validator.merge_equivalent_cases(candidates, checks)
    checks = validator.check_candidates(cases, contract)
    coverage = validator.trace_coverage(model, cases)
    gap_decisions = {}

    # P-17: Recheck coverage after each approved batch, at most twice.
    for _ in range(2):
        pending = [gap for gap in coverage.uncovered_items if gap.id not in gap_decisions]
        if not pending:
            break
        decisions = reviewer.decide_gaps(pending)
        gap_decisions.update({decision.gap_id: decision for decision in decisions})
        confirmed = [gap for gap in decisions if gap.decision == "confirmed"]
        if not confirmed:
            break

        supplements = designer.fill_confirmed_gaps(model, confirmed)
        supplement_checks = validator.check_candidates(supplements, contract)
        cases = validator.merge_equivalent_cases(
            cases + supplements, {**checks, **supplement_checks}
        )
        checks = validator.check_candidates(cases, contract)
        coverage = validator.trace_coverage(model, cases)

    # Audit: Validate setup, reset and cleanup plans before the tester decides.
    fixture_plans = fixture_catalog.plan_setup_and_cleanup(cases, fixtures)
    fixture_checks = validator.check_fixture_plans(fixture_plans)
    reviews = reviewer.audit_cases(cases, checks, fixture_checks, coverage)
    final_coverage = validator.trace_reviewed_coverage(model, cases, reviews)

    # Postman: Validate the translated assertions, then get a release decision.
    eligible = [
        case for case in cases
        if reviews[case.id].approved
        and checks[case.id].oracle_supported
        and fixture_checks[case.id].ready
    ]
    postman_draft = exporter.build_postman_draft(eligible, fixture_plans)
    export_checks = validator.check_postman_draft(postman_draft, eligible)
    release = reviewer.confirm_postman_export(postman_draft, export_checks)
    postman_cases = [
        case for case in eligible
        if export_checks[case.id].passed and case.id in release.approved_case_ids
    ]

    return exporter.write(
        endpoint=endpoint,
        test_cases=cases,
        reviews=reviews,
        coverage=final_coverage,
        gap_decisions=gap_decisions,
        remaining_gaps=final_coverage.uncovered_items,
        fixture_plans=fixture_plans,
        checks=checks,
        fixture_checks=fixture_checks,
        postman_draft=postman_draft,
        postman_checks=export_checks,
        postman_cases=postman_cases,
    )
