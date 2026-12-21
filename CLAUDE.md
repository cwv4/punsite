Context:
Windows machine, Angular app, Node, NPM, IntelliJ

Build and test:
- Backend: Maven multi-module, JDK 25 (`JAVA_HOME` may point at JDK 17 on this machine; IntelliJ uses 25). `mvn test` from root.
- Frontend (`pun-ui`): `npx ng test --watch=false`, `npx ng lint` (no `--fix` unless asked), `npx prettier --check src`.
- `pun-ui/scripts/check.js` runs `prettier --write` and `ng lint --fix`, so it rewrites files. Don't run it unless asked.

Structure:
- Module dependencies: `pun-app` -> `pun-details` -> `pun-core`.
- Frontend path aliases: `@core`, `@layout`, `@features`, `@shared`, `@models`, `@services`.
- Specs sit next to their source file. Frontend tests use Vitest globals (`vi`).

Conventions:
- Preserve each file's existing line endings (these files are LF).
- Frontend uses Prettier (4-space indent, single quotes, print width 100) and `.editorconfig`.
- Frontend coverage gate (`check.js`): 80% statements/branches/lines, 100% functions. Keep the error paths tested.

API contract:
- `GET /api/pun/all` returns `List<String>`. The controller (`pun-app`) and `PunHttpService` (`pun-ui`) must change together.
