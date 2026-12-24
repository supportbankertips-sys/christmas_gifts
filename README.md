# Christmas Gifts — Spin & Win

A Next.js + TypeScript + MongoDB Atlas starter for a Kenyan Christmas rewards platform.

## Included
- Responsive festive landing page and game preview
- Player registration/login using bcrypt password hashing and HTTP-only JWT cookie
- MongoDB Atlas connection and suggested indexes
- User, wallet, transaction and game collection foundations
- Account and wallet screens
- Server-side spin API boundary with age/KYC and operator activation checks
- Paylorke payment adapter boundary
- Vercel-ready configuration

## Important production status
This is a deployable **starter**, not a live-money gambling/payment system. Real-money spins and payment flows are intentionally fail-closed. Do not accept deposits or advertise live play until all of the following are implemented, reviewed and tested:
1. Verify the operator's licence and permitted game/payment activities with the relevant Kenyan authorities.
2. Publish approved terms, prize schedule, odds, RTP/house edge disclosures, privacy notice, complaints and responsible-gaming policy.
3. Configure KYC/AML, age/identity verification, geofencing if required, self-exclusion, cooling-off and deposit/loss/time limits.
4. Complete a transactional wallet ledger and concurrency-safe debit/credit/refund flows using MongoDB replica-set transactions.
5. Complete independent game RNG testing and audit logs; configure and fund the prize pool.
6. Implement Paylorke strictly against the current official API docs: https://docs.paylorke.com/. Confirm authentication/signatures, request schemas, idempotency, webhook verification, status polling and payout handling. Never credit on a browser redirect or unverified callback.
7. Security review, penetration testing, reconciliation tests and production monitoring.

The spin endpoint currently returns a locked response even if a settings record is present. This is intentional: the wallet debit, payout ledger, and game approval must be implemented and audited before activation.

## Local setup
Requirements: Node.js 20+, MongoDB Atlas database.

```bash
cp .env.example .env.local
npm install
npm run dev
```

Set `MONGODB_URI`, `MONGODB_DB_NAME`, and a long random `JWT_SECRET` in `.env.local`.

## MongoDB Atlas
1. Create a MongoDB Atlas cluster.
2. Create a database user with a strong password.
3. Add your deployment IP/network access rule (for Vercel, use the provider's current networking guidance; avoid unrestricted access unless your security review explicitly accepts it).
4. Copy the driver connection string into `MONGODB_URI`.
5. Set `MONGODB_DB_NAME=christmas_gifts`.

Collections are created on first writes. Suggested unique indexes are provided in `lib/db.ts`; call `ensureIndexes()` from a controlled deployment/admin initialization step.

## Vercel deployment
1. Push this project to a private GitHub repository.
2. Import it into Vercel.
3. Add environment variables from `.env.example` in Vercel Project Settings.
4. Deploy and test registration/login against a non-production database first.
5. Do not set game activation or enable payments until the production-readiness checklist is complete.

## Paylorke
The `lib/paylorke.ts` file is an explicit adapter boundary. The documentation URL was supplied, but endpoint/authentication details have not been verified in this build. Add the exact documented request and callback handling only after checking the current provider specification. Keep all API secrets server-side.

## Money representation
Store KES values as integer minor units (1 KSh = 100 units) in wallet and ledger records to avoid floating-point rounding errors.

## Admin
No default admin credentials are created. Provision the first administrator securely through a one-time controlled database operation after deployment; never ship a hard-coded admin password.
