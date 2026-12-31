---
description: Run full test suite, verify Angular AOT compilation, and execute code linting
---

Execute quality pipeline:
1. `npx tsc --noEmit -p tsconfig.app.json` (verifies strict TypeScript compilation)
2. `npm test -- --watch=false` (validates scoring logic, all Atoms/Values/Ideologies, Pure Core prose, graph rules, codec, and state sanitization)
3. `npx ng build --configuration production` (verifies Angular 21 zoneless AOT compilation)
4. `npm run lint` (checks TypeScript syntax and ESLint rules)
