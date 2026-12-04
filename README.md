# MILES — Enterprise AI Knowledge Intelligence

**Institutional knowledge. Human impact.**

A nonprofit knowledge intelligence portfolio application for the fictional **Meridian Community Foundation**. All policy documents are synthetic and contain no real personnel or case records.

## Current implementation

- Premium light/dark design, collapsible navigation, mobile navigation and global document search.
- Eight named destinations: Overview, Ask MILES, Knowledge Library, Document Management, AI Evaluation, Feedback & Insights, System Architecture and Settings.
- Twelve substantive synthetic approved documents across eight categories, including metadata, filtering, dedicated document URLs and text download.
- Thirty evaluation cases with expected behavior and source identifiers. **All remain pending.**
- Transparent zero/undefined activity states. No fabricated responses or scores.

## Not implemented yet

Database persistence, user profiles, sign-in, role checks, document creation/editing/uploading/publishing/archiving, chunk indexing, semantic retrieval, live model calls, database-backed conversation threads, feedback recording, evaluation execution and usage analytics. These depend on service approval. User profiles are required. Conversation choices: **separate conversations with database persistence**.

## Development

```sh
bun install
bun run dev
bun run test
```

The local preview normally runs on port 8080. Use `bun run build` for deployment outside the managed editor. The editor manages preview compilation.

## Stack and organization

React 19, TypeScript, TanStack Start and Router, Tailwind CSS v4, Radix primitives and Lucide. `src/styles.css` owns semantic design tokens. `src/components/miles` contains the shared shell and presentation. `src/lib/miles/knowledge.ts` is the synthetic corpus; `evaluations.ts` is the evaluation dataset. Each content route owns its metadata.

## Configuration and costs

No application secrets are needed for the current read-only phase. `.env.example` documents future configuration names without values. Do not expose server secrets through `VITE_` variables. Lovable provisions Cloud settings and the AI Gateway key when services are approved.

Cloud resources and AI usage consume workspace credits. Applicable free allowances depend on workspace plan; do not treat them as unlimited free service. Get owner approval before activation.

## Planned data schema and architecture

See `docs/architecture.md`. The UI currently reads bundled synthetic documents; this is not a database or RAG implementation. The planned AI pipeline will use server-side calls, approved-source retrieval and validated citations. Semantic retrieval is planned using the default embeddings model and its native vector size, subject to confirmed workspace availability.

## Evaluation and testing

```sh
bunx vitest run src/lib/miles/knowledge.test.ts src/test/app-routing.test.tsx --maxWorkers=2
```

Tests check library size, synthetic markers, metadata, category coverage, filtering, evaluation count and pending states. The thirty AI questions are a dataset, not executed AI tests. Future evaluation must store retrieval and citation checks separately from human correctness review. No accuracy claims are made.

## AI-assisted development

The interface, fictional corpus and test dataset were drafted with an AI coding assistant from the supplied product brief. Automated tests and browser checks validate the initial experience; they do not validate policy legality, production security or model performance. Synthetic policies need human review before any real organizational use.

## Known limitations

Substring search is not semantic retrieval. Themes are session-only. Administrative screens are read-only and explicitly identify missing services. There are no production certifications, external provider guarantees or persisted usage records. The application is not yet a completed live AI platform.
