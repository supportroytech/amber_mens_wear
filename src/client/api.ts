export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  if (init?.body && !(init.body instanceof FormData) && !headers.has("content-type")) {
    headers.set("content-type", "application/json");
  }
  headers.set("x-amber-admin", "1");
  const response = await fetch(path, { ...init, headers, credentials: "same-origin" });
  const payload = (await response.json().catch(() => ({}))) as { error?: string };
  if (!response.ok) {
    const message = payload.error || "The house could not complete that.";
    if (message === "Storage is full") alert("Storage is full");
    throw new Error(message);
  }
  return payload as T;
}
