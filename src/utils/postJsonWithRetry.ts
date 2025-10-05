export async function postJsonWithRetry<T>(
    url: string,
    body: unknown,
    {
        retries = 2,
        timeoutMs = 8000,
    } = {}
): Promise<T> {
    let attempt = 0;
    while (true) {
        const ac = new AbortController();
        const t = setTimeout(() => ac.abort(), timeoutMs);
        try {
            const resp = await fetch(url, {
                method: "POST",
                // headers: sendJsonHeader ? { "Content-Type": "application/json" } : undefined,
                body: JSON.stringify(body),
                signal: ac.signal,
            });
            if (!resp.ok) {
                const txt = await resp.text().catch(() => "");
                throw new Error(`HTTP ${resp.status} ${txt}`);
            }
            return (await resp.json()) as T;
        } catch (err) {
            if (attempt >= retries) throw err;
            attempt++;
        } finally {
            clearTimeout(t);
        }
    }
}