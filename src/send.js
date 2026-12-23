import { buildDigest } from "./digest.js";

export const MESSAGE_LIMIT = 2000;

// Posts the digest. The chat service rejects anything over MESSAGE_LIMIT.
export async function sendDigest(client, title, comments) {
  const body = buildDigest(title, comments, MESSAGE_LIMIT);
  const res = await client.post(body);
  if (!res.ok) throw new Error(`digest rejected: ${res.status}`);
}
