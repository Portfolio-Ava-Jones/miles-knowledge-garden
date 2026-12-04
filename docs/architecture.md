# Architecture and status

## Implemented data flow

Browser / SSR page → bundled synthetic documents → substring filter → escaped text reader.

The root shell provides navigation, theme state and search. No backend is connected. All documents are labeled synthetic and evaluation cases are pending.

## Planned grounded-answer flow

User interface → authenticated server request → semantic retrieval → knowledge database → server-side AI Gateway → citation validation → streaming grounded response → stored evaluation and feedback.

Planned boundaries: app-internal operations use TanStack server functions; raw streaming uses a server route with verified caller identity. Worker execution requires web-compatible libraries. Secrets stay inside server handlers. Administrative actions must verify roles at the server boundary.

## Proposed schema (not created)

| Entity | Core fields | Access |
| --- | --- | --- |
| documents | id, title, category, owner, version, effective_date, approval_status, content, updated_at, synthetic, processing_status | Approved library reads; role-verified writes |
| chunks | id, document_id, ordinal, excerpt, embedding, source_id, version | Retrieval over approved current documents |
| threads | id, user_id, title, created_at, updated_at | Owner only |
| messages | UUID id, thread_id, optional SDK message text id, parts, role, created_at | Thread owner only |
| retrieval_records | message_id, chunk_ids, latency, citation_checks | Owner; narrowly authorized analysis |
| feedback | id, message_id, user_id, helpful, created_at | Owner writes; authorized aggregate reads |
| evaluation_cases | id, question, expected_behavior, expected_sources, category | Evaluation administrators |
| evaluation_runs/results | run_id, case_id, retrieved_sources, citation_validity, unsupported_handling, latency, human_review | Evaluation administrators |
| profiles (if approved) | user_id, display_name, avatar, preferences | Owner only |
| roles | user_id, role | Verified server-side administrative role handling |

Every public database table must receive explicit grants before RLS policies. Seed data should be inserted through a migration, never on page load. No table in this proposal has been created.

## Retrieval proposal

Normalize content, split at meaningful section boundaries and retain document/version source identifiers. Embed corpus and queries with `google/gemini-embedding-2` at native dimensionality. Confirm availability and charges before implementation. Filter unapproved and archived rows before retrieval. Re-index atomically when approved documents change.

## Grounding and security proposal

Use the workspace-default text model on its supported streaming surface after availability checks. Keep system instructions separate from retrieved text; treat documents and user prompts as untrusted data. Validate every citation against retrieved source identifiers. Refuse unsupported policy conclusions. Do not solicit or store real PII in the demonstration. Enforce authenticated ownership, admin roles, input bounds and durable rate limits.

## Evaluation methodology

The thirty cases are unexecuted. Planned execution records source retrieval, citation validity, unsupported handling and measured latency. Answer correctness is a human review outcome, not a fabricated automated score. Batch execution must respect credit limits, avoid blind retries and preserve ambiguous outcomes for review.

## Initial verification

Library behavior, navigation, document reading, themes and mobile layout are verified independently from future backend flows. Tests exist for content count, synthetic labeling, source identifiers and pending evaluation status. No live RAG or authenticated administrative workflow has been verified.
