/**
 * Pure helper to dispatch public web funnel events (/properties/[id] & /book-viewing)
 * directly into White-Caves-Server POST /api/sanctum/dispatch (:5000).
 */
export interface SanctumPublicDispatchInput {
  sourceChannel: 'WEB_WHATSAPP_LINDA' | 'WEB_BOOK_VIEWING';
  intent: string;
  payload: Record<string, unknown>;
}

const SERVER_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';

export async function dispatchToSanctumMesh(input: SanctumPublicDispatchInput): Promise<void> {
  try {
    await fetch(`${SERVER_URL}/api/sanctum/dispatch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
  } catch {
    // Non-blocking telemetry/dispatch so public UX never stalls
  }
}
