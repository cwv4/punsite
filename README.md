# PunSite
A website for finding, storing, creating, and sharing puns.

## Requirements
- JDK 25 (the pom targets release 25)
- Node and npm (for `pun-ui`)
- Maven, or the included `mvnw` wrapper

## Modules
- `pun-core`: pun domain model, repository interface, and `PunService`
- `pun-details`: mock repository implementation (in-memory data)
- `pun-app`: Spring Boot app, HTTP controller, and wiring
- `pun-ui`: Angular frontend (see `pun-ui/README.md`)

## Running locally
1. Build and start the backend (port 8080):
   ```bash
   mvn -pl pun-app -am package -DskipTests
   java -jar pun-app/target/pun-app-0.0.1-SNAPSHOT.jar
   ```
   Or run `PunApplication` from IntelliJ.
2. Start the frontend (port 4200):
   ```bash
   cd pun-ui
   npm install
   npx ng serve
   ```
3. Open `http://localhost:4200`.

## API
- `GET /api/pun/all` returns a JSON array of pun strings.
- The dev server proxies `/api` to `http://localhost:8080` (see `pun-ui/proxy.conf.json`).

Puns come from an in-memory mock, so nothing is persisted.

## Tests
- Backend: `mvn test` from the repo root (JDK 25).
- Frontend: `cd pun-ui && npx ng test --watch=false`
