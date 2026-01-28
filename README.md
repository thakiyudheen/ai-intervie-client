# Documentation Strategy: "Living Documentation"

**Goal:** Ensure documentation is accurate, drift-free, and corporate-grade.

## Phase 1: Transitional (Current State)

_Use this phase while Test coverage is low._

### 1. API Behavior Docs (Manual but Structured)

Since tests are not yet reliable documentation, we will write **Structured Behavior Specs** in Markdown.

- **Format**: Gherkin-style ("Given/When/Then") plain text.
- **Location**: `docs/specs/{module}/{feature}.md`.
- **Purpose**: These serve as the "requirements" for the future tests.
- **Rule**: Every behavior doc MUST describe:
  - **Happy Path**: What happens when everything goes right?
  - **Edge Cases**: What if the user is inactive? What if the subscription is expired?
  - **Technical Implementation**: Which Use Case is called? Key DB queries? (Briefly).

### 2. Automated Reference (Swagger)

- **Status**: **Implement Immediately**.
- Even with manual behavior docs, the _structure_ (Request/Response shapes) should still be auto-generated from code logic to prevent schema drift.

---

## Phase 2: Target State (Future)

_Transition to this once Test Framework is solid._

### 1. Tests as Documentation

Replace the manual Behavior Specs with Integration Tests.

- **Strategy**: The "Given/When/Then" text from Phase 1 becomes the Test Suite descriptions.
- **Tooling**: Use test reporters to generate the HTML documentation from the test execution.

### 2. ADRs (Architecture Decision Records)

- **What**: Why did we choose particular technologies or patterns?
- **Where**: `docs/adr/`.

---

## Implementation Guide (Phase 1)

1.  **Create Template**: Use `docs/templates/api_behavior_template.md`.
2.  **Write Spec**: Before coding (or refactoring), write the Spec file.
3.  **Review**: Product/Lead reviews the Spec.
4.  **Code**: Implement to match the Spec.
