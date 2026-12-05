/** Best-effort per-instance limiter. Use a shared edge/WAF limiter when hosting multiple instances. */
export function createRateLimiter(limit: number, windowMs: number, maxKeys = 5000) {
  const hits = new Map<string, { startedAt: number; count: number }>();
  return (key: string, now = Date.now()): boolean => {
    let bucket = hits.get(key);
    if (bucket && now - bucket.startedAt >= windowMs) { hits.delete(key); bucket = undefined; }
    if (!bucket) {
      if (hits.size >= maxKeys) for (const [id, value] of hits) if (now - value.startedAt >= windowMs) hits.delete(id);
      // Never clear active limits when the map fills: refusing a new key prevents a quota bypass.
      if (hits.size >= maxKeys) return false;
      bucket = { startedAt: now, count: 0 };
      hits.set(key, bucket);
    }
    bucket.count += 1;
    return bucket.count <= limit;
  };
}

export class RequestBodyError extends Error {
  constructor(message: string, readonly status: number) { super(message); }
}

/** Bounds memory before parsing JSON, including requests without Content-Length. */
export async function readBoundedJson(request: Request, maxBytes = 65536): Promise<unknown> {
  if (Number(request.headers.get('content-length')) > maxBytes) throw new RequestBodyError('Request body is too large.', 413);
  const reader = request.body?.getReader();
  if (!reader) throw new RequestBodyError('Invalid JSON body.', 400);
  let size = 0; let text = ''; const decoder = new TextDecoder();
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) { await reader.cancel(); throw new RequestBodyError('Request body is too large.', 413); }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    try { return JSON.parse(text); } catch { throw new RequestBodyError('Invalid JSON body.', 400); }
  } finally { reader.releaseLock(); }
}
