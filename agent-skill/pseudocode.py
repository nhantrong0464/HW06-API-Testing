"""P-61 pseudocode for a human-reviewed REST/JSON test-case generator.

Follows the six steps confirmed in
ai-audit/inputs/P-60_P-62_generator_design.md (section P-61) and the decisions
taken after the P-60 critique. Each step names its testing technique and the
point where the tester reviews the result.

Collaborators (interfaces only):
    reader          reads the spec, SRS and redacted responses
    designer        builds the model and proposes cases
    validator       runs mechanical checks; never overrides a tester decision (W4)
    reviewer        the human tester; every approval comes from here
    fixture_catalog knows the confirmed seed data and setup/reset operations
    exporter        writes Markdown/CSV tables and the Postman collection

Out of scope (decision "Điểm duyệt ... P-40"): running the suite, classifying
failures and deciding whether to report a bug. The generator does not edit its
own prompts (W5); recurring audit findings are passed to the next run by the
tester as `lessons`.
"""

MAX_GAP_ROUNDS = 2  # W1: P-17 stops after two rounds at most.

TECHNIQUES = (
    "EP", "BVA", "decision tables", "state transitions",
    "defensive security checks", "schema",
)

# Decision "Câu hỏi bổ sung cho prompt P-11/P-12": asked while modelling.
MODELLING_QUESTIONS = (
    "Which actors (roles, owners, anonymous) can call the endpoint?",
    "Which control object must stay unchanged when the target changes?",
    "What happens at the parse/header layer (Content-Type, malformed body)?",
    "Which multi-step chains reach the state under test?",
)


def step_1_contract(endpoint, sources, fixtures, c):
    """Step 1 · P-10 · requirement tracing (FR/SEC).

    Input:  endpoint (method + path), spec/SRS sources, fixture catalogue.
    Output: contract = scope, requirement IDs with source excerpts,
            contradictions and assumptions.
    Human:  YES. The tester approves requirements, contradictions and fixtures.
            Without approval the run stops and returns a clarification package.
    """
    contract = c.reader.extract_requirements(endpoint, sources)
    approval = c.reviewer.confirm_contract(contract, fixtures)
    return contract, approval


def step_2_model(contract, samples, lessons, c):
    """Step 2 · P-11–P-14 · EP, BVA, decision tables, state, defensive security, schema.

    Input:  approved contract and redacted real responses (optional).
    Output: model (classes, boundaries, rules, edges, schema constraints)
            and the baseline the tester approved.
    Human:  YES. The tester confirms the source of each schema constraint (H3)
            and which observed samples become the baseline (H5). An observed
            response is evidence, not an oracle, until approved.
    """
    model = c.designer.build_model(
        contract,
        techniques=TECHNIQUES,
        questions=MODELLING_QUESTIONS,
        lessons=lessons,  # P-25 findings and recurring audit issues (W5)
    )
    observations = c.reader.read_redacted_responses(samples)
    baseline = c.reviewer.confirm_baseline(model.schema_constraints, observations)
    return model, baseline


def step_3_cases(model, baseline, contract, c):
    """Step 3 · P-15–P-16 · case generation, assertion merging, traceability.

    Input:  model and approved baseline.
    Output: cases, per-case check flags, coverage matrix with uncovered items.
    Human:  in step 4. The matrix supports the tester's gap decisions.

    Rules applied by the designer/validator:
      H1  HTTP status not fixed by the contract is recorded as "undetermined";
          the case asserts the business invariant instead.
      H4  every expected cites a requirement ID and source excerpt; the
          validator flags citations that do not match the source.
      W6  candidates are merged only when fixture, action and execution goal
          match; distinct assertions and their original requirement IDs are kept.
    """
    candidates = c.designer.propose_cases(model, baseline)
    checks = c.validator.check_candidates(candidates, contract)
    cases = c.validator.merge_equivalent_cases(candidates, checks)
    checks = c.validator.check_candidates(cases, contract)
    coverage = c.validator.trace_coverage(model, cases)
    return cases, checks, coverage


def step_4_gaps(model, contract, cases, checks, coverage, c):
    """Step 4 · P-17 · coverage completion.

    Input:  uncovered items from the coverage matrix.
    Output: gap decisions and supplementary cases, at most MAX_GAP_ROUNDS rounds.
    Human:  YES. The tester marks each gap confirmed, rejected or deferred.
            Cases are generated only for confirmed gaps. Rejected, deferred and
            unprocessed gaps are all recorded.

    Stops (W1) when no undecided gap remains, when no gap is confirmed in a
    round, or after the second round.
    """
    decisions = {}
    for _ in range(MAX_GAP_ROUNDS):
        pending = [g for g in coverage.uncovered_items if g.id not in decisions]
        if not pending:
            break
        round_decisions = c.reviewer.decide_gaps(pending)
        decisions.update({d.gap_id: d for d in round_decisions})
        confirmed = [d for d in round_decisions if d.decision == "confirmed"]
        if not confirmed:
            break

        supplements = c.designer.fill_confirmed_gaps(model, confirmed)
        supplement_checks = c.validator.check_candidates(supplements, contract)
        cases = c.validator.merge_equivalent_cases(
            cases + supplements, {**checks, **supplement_checks}
        )
        checks = c.validator.check_candidates(cases, contract)
        coverage = c.validator.trace_coverage(model, cases)

    unprocessed = [g for g in coverage.uncovered_items if g.id not in decisions]
    return cases, checks, coverage, decisions, unprocessed


def step_5_audit(model, cases, checks, coverage, fixtures, c):
    """Step 5 · audit and test-data preparation.

    Input:  cases and the fixture catalogue.
    Output: setup/reset/cleanup plan per case (W2), fixture checks,
            the tester's review per case and reviewed coverage.
    Human:  YES. The tester reviews expected, sources, fixtures and the audit
            label, and settles any P-20 reviewer remarks.

    Labels stay VALID / INVALID / INCOMPLETE and are set only by the tester.
    "Characterization" is an attribute of an expected, not a label. Metrics keep
    a separate denominator per group: original AI set, P-17 supplements,
    static-review cases and HTTP cases.
    """
    plans = c.fixture_catalog.plan_setup_and_cleanup(cases, fixtures)
    fixture_checks = c.validator.check_fixture_plans(plans)  # seed or confirmed setup only
    reviews = c.reviewer.audit_cases(cases, checks, fixture_checks, coverage)
    reviewed_coverage = c.validator.trace_reviewed_coverage(model, cases, reviews)
    metrics = c.validator.count_by_group(cases, reviews)
    return plans, fixture_checks, reviews, reviewed_coverage, metrics


def step_6_postman(cases, checks, plans, fixture_checks, reviews, c):
    """Step 6 · assertion review and Postman export.

    Input:  cases that are approved, oracle-supported and fixture-ready.
    Output: Postman draft, preflight results (syntax, assertion vs expected)
            and the export package.
    Human:  YES. The tester reads the scripts, runs a representative trial in a
            test environment and approves export case by case (W3).

    The validator result and the tester decision are stored separately (W4);
    a case is exported only when both allow it.
    """
    eligible = [
        case for case in cases
        if reviews[case.id].approved
        and checks[case.id].oracle_supported
        and fixture_checks[case.id].ready
    ]
    draft = c.exporter.build_postman_draft(eligible, plans)
    export_checks = c.validator.check_postman_draft(draft, eligible)
    release = c.reviewer.confirm_postman_export(draft, export_checks)
    exported = [
        case for case in eligible
        if export_checks[case.id].passed and case.id in release.approved_case_ids
    ]
    return draft, export_checks, release, exported


def generate_suite(endpoint, sources, samples, fixtures, collaborators, lessons=()):
    """Run steps 1–6 for one endpoint and return the review package.

    Only cases that pass every tester approval and validator check reach the
    Postman export. Everything else is still written with its status so the
    tester can see what was rejected, deferred or left uncovered.
    """
    c = collaborators

    contract, approval = step_1_contract(endpoint, sources, fixtures, c)
    if not approval.approved:
        return c.exporter.write_pending(endpoint, contract, approval.questions)

    model, baseline = step_2_model(contract, samples, lessons, c)
    cases, checks, coverage = step_3_cases(model, baseline, contract, c)
    cases, checks, coverage, gap_decisions, unprocessed = step_4_gaps(
        model, contract, cases, checks, coverage, c
    )
    plans, fixture_checks, reviews, reviewed_coverage, metrics = step_5_audit(
        model, cases, checks, coverage, fixtures, c
    )
    draft, export_checks, release, exported = step_6_postman(
        cases, checks, plans, fixture_checks, reviews, c
    )

    return c.exporter.write(
        endpoint=endpoint,
        contract=contract,
        baseline=baseline,
        test_cases=cases,
        checks=checks,
        reviews=reviews,
        metrics=metrics,
        coverage=reviewed_coverage,
        gap_decisions=gap_decisions,
        unprocessed_gaps=unprocessed,
        remaining_gaps=reviewed_coverage.uncovered_items,
        fixture_plans=plans,
        fixture_checks=fixture_checks,
        postman_draft=draft,
        postman_checks=export_checks,
        postman_release=release,
        postman_cases=exported,
    )
