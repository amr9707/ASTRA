import { useState, useEffect } from "react";
export function useAccount() {
  const [user, setUser] = useState(null);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  async function request(action, body, signal) {
    setBusy(true);
    setError("");
    try {
      const r = await fetch(
        "/api/account/" + action,
        body
          ? {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(body),
            }
          : { signal },
      );
      const data = await r.json();
      if (!r.ok) {
        if (r.status === 401 && action === "favorite") setUser(null);
        throw Error(data || "تعذّر إتمام الطلب");
      }
      setUser(data);
      return true;
    } catch (err) {
      if (signal?.aborted) return false;
      setError(err.message);
      return false;
    } finally {
      if (!signal?.aborted) setBusy(false);
    }
  }
  useEffect(() => {
    const controller = new AbortController();
    request("session", null, controller.signal);
    return () => controller.abort();
  }, []);
  return { user, busy, error, request, clear: () => setError("") };
}
