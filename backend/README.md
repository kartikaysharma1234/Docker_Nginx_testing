# Mini Expense Tracker Backend

Production-ready Node.js + Express.js + TypeScript + MongoDB backend using a layered architecture.

## Scripts

```bash
npm install
npm run dev
npm run build
npm start
npm run lint
npm test
```

## Environment

Create `.env` values as needed:

```env
PORT=8000
MONGO_URI=mongodb://localhost:27017/mini-expense-tracker
AUTH_ENABLED=false
API_KEY=
```

## Endpoints

- `GET /health`
- `POST /api/expenses`
- `GET /api/expenses`
- `GET /api/expenses/:id`
- `PUT /api/expenses/:id`
- `DELETE /api/expenses/:id`
- `GET /api/expenses/summary/monthly`
- `GET /api/expenses/summary/category`
- `GET /api/expenses/summary/total`
- `GET /api/expenses/recent`

Filters are available on `GET /api/expenses`: `search`, `category`, `paymentMethod`, `from`, `to`, `page`, `limit`, `sortBy`, and `sortOrder`.

