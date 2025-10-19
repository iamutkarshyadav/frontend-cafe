# Café Frontend

React + Vite app for the Café backend.

## Scripts
- install: `npm install`
- dev: `npm run dev`
- build: `npm run build`

From repo root you can run both backend and frontend: `npm run dev`.

## Env
Copy `.env.example` to `.env` inside `frontend/` and adjust if needed.

```
VITE_API_URL=http://localhost:5000
```

## Notes
- Admin token is stored in localStorage with key `cafe_token`.
- Protected routes redirect to `/admin/login` on missing/invalid token.
- The backend does not provide `/api/menu/:id` or `/api/orders/:id`; the app fetches the list and finds the item by id.
