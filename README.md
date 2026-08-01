# Till 9 AI

Angular 21 LTS landing page for AI and n8n automation services.

## Run locally

```bash
npm install
npm start
```

The app runs at `http://localhost:4200` by default.

## Project structure

- `src/app/core/models`: shared TypeScript models
- `src/app/core/services`: singleton application services
- `src/app/core/repositories`: persistence contracts ready for a Firebase implementation
- `src/app/shared/components`: reusable presentation components
- `src/app/features`: page features grouped by business area
- `src/app/layout`: header and footer components

## Firebase later

Install `firebase` and `@angular/fire`, fill the values in `src/environments/environment.ts`, then implement `LeadRepository` with Firestore. UI components do not need to change.
