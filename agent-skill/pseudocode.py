"""Pseudocode for a review-gated REST/JSON test-case generator.

The collaborators below describe interfaces. An implementation can supply a
document parser, model, reviewer, validator and fixture catalog independently.
"""


def generate_suite(endpoint, sources, samples, fixtures, collaborators):
    contract = collaborators.reader.extract_requirements(endpoint, sources)
    contract = collaborators.reviewer.confirm_contract(contract, fixtures)

    model = collaborators.designer.build_model(
        contract,
        techniques=("EP", "BVA", "decision tables", "state transitions", "schema"),
    )
    observations = collaborators.reader.read_redacted_responses(samples)
    candidates = collaborators.designer.propose_cases(model, observations)

    checked = collaborators.validator.validate(candidates, contract, fixtures)
    unique = collaborators.validator.deduplicate(checked)
    coverage = collaborators.validator.trace_coverage(model, unique)
    gaps = collaborators.reviewer.decide_gaps(coverage.uncovered_items)

    confirmed_gaps = [gap for gap in gaps if gap.decision == "confirmed"]
    supplements = collaborators.designer.fill_confirmed_gaps(model, confirmed_gaps)
    checked_supplements = collaborators.validator.validate(supplements, contract, fixtures)
    combined = collaborators.validator.deduplicate([*unique, *checked_supplements])

    reviews = collaborators.reviewer.audit_cases(combined)
    reviewed = collaborators.validator.validate(reviews, contract, fixtures)
    final_coverage = collaborators.validator.trace_coverage(model, reviewed)
    runnable = [
        case for case in reviewed
        if case.approved and case.oracle_supported and case.fixture_ready
    ]

    return collaborators.exporter.write(
        endpoint=endpoint,
        test_cases=reviewed,
        coverage=final_coverage,
        gap_decisions=gaps,
        postman_cases=runnable,
    )
