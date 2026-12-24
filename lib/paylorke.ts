/**
 * Paylorke adapter boundary.
 *
 * IMPORTANT: The API contract must be implemented against the current official
 * documentation at https://docs.paylorke.com/. Do not guess endpoint paths,
 * signature algorithms, or request fields. Until verified and implemented,
 * deposits/withdrawals stay pending and no wallet is credited/debited.
 */
export function paylorkeConfigured() {
  return Boolean(process.env.PAYLORKE_BASE_URL && process.env.PAYLORKE_API_KEY &&
    process.env.PAYLORKE_API_SECRET && process.env.PAYLORKE_WEBHOOK_SECRET);
}
export function paylorkeNotReady() {
  return {
    ok: false,
    code: "PAYLORKE_ADAPTER_NOT_CONFIGURED",
    message: "Payment processing is not enabled. Complete and test the Paylorke adapter using the official API documentation first."
  };
}
