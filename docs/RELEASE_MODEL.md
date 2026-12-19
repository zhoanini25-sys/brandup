# BrandUp release model

BrandUp is developed as one shared platform and delivered through three controlled artifacts.

## 1. Shared Foundation (authoritative)

The Foundation contains the shared UI, domain behavior, API contracts, backend, provider adapters, tests, deterministic offline core and both target-specific host/packaging projects. It is the only source of truth. Shared business logic, authorization, validation, persistence contracts and user-facing behavior must be changed here first.

## 2. Derived Web release

`npm run web:release` runs frontend validation, generates the static assets and applies the production-web packaging policy. The deployable server topology and operator steps live in `deploy/web/`. This derived package includes the Web UI, backend, database migration set and reverse-proxy/deployment configuration. It excludes the native desktop installer target.

## 3. Derived Desktop release (later)

The Desktop deliverable will be built from the same Foundation when native Rust compilation, Windows installer, disconnected-machine, data migration, backup/restore and runtime security gates pass. It is not represented as a finished executable merely because the Web target is deployable.

## Rules

- Do not independently evolve product logic in either derived artifact.
- Apply shared fixes to the Foundation and regenerate the Web/Desktop deliverable.
- Keep target-only code isolated behind the platform adapters and build scripts.
- Each artifact carries a manifest identifying its Foundation version and source commit/hash.
- A derived release is a snapshot, not another source of truth.
