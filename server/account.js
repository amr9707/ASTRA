import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { planets } from "../src/data/planets.js";

const derive = promisify(scrypt);
const sessions = new Map();
const path = ".astra/users.json";
const users = new Map(
  existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : [],
);
function save() {
  mkdirSync(".astra", { recursive: true });
  writeFileSync(path, JSON.stringify([...users]), { mode: 0o600 });
}

export async function account(req, res) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  function send(status, data) {
    res.statusCode = status;
    res.end(JSON.stringify(data));
  }
  const token = req.headers.cookie?.match(/(?:^|; *)astra=([a-f0-9]+)/)?.[1];
  const session = sessions.get(token);
  const current = session?.until > Date.now() ? session.email : null;
  const profile = (email) => ({ email, favorites: users.get(email).favorites });
  if (req.method === "GET" && req.url === "/session")
    return send(200, current ? profile(current) : null);
  if (
    req.method !== "POST" ||
    req.headers["content-type"] !== "application/json" ||
    (req.headers.origin &&
      new URL(req.headers.origin).host !== req.headers.host)
  )
    return send(403, null);
  try {
    let raw = "";
    req.setEncoding("utf8");
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 4096) return send(413, null);
    }
    const body = JSON.parse(raw);
    if (req.url === "/logout") {
      sessions.delete(token);
      res.setHeader(
        "Set-Cookie",
        "astra=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0",
      );
      return send(200, null);
    }
    if (req.url === "/favorite") {
      if (!current) return send(401, "سجّل الدخول أولاً");
      if (!planets.some((p) => p.id === body.id))
        return send(400, "كوكب غير معروف");
      const user = users.get(current);
      const ids = new Set(user.favorites);
      if (ids.has(body.id)) ids.delete(body.id);
      else ids.add(body.id);
      user.favorites = [...ids];
      save();
      return send(200, profile(current));
    }
    if (!["/register", "/login"].includes(req.url)) return send(404, null);
    const email = body.email.trim().toLowerCase();
    const password = body.password;
    if (
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ||
      typeof password !== "string" ||
      password.length < 8
    )
      return send(400, "أدخل بريدًا صحيحًا وكلمة مرور من ٨ أحرف على الأقل");
    const user = users.get(email);
    const salt = user?.salt ?? randomBytes(16).toString("hex");
    const key = await derive(password, salt, 64);
    if (req.url === "/register") {
      if (users.has(email)) return send(409, "هذا البريد مسجّل بالفعل");
      users.set(email, { salt, hash: key.toString("hex"), favorites: [] });
      save();
    } else if (!user || !timingSafeEqual(key, Buffer.from(user.hash, "hex")))
      return send(401, "البريد أو كلمة المرور غير صحيحة");
    sessions.delete(token);
    const id = randomBytes(32).toString("hex");
    sessions.set(id, { email, until: Date.now() + 86400000 });
    res.setHeader(
      "Set-Cookie",
      "astra=" + id + "; HttpOnly; SameSite=Lax; Path=/; Max-Age=86400",
    );
    send(200, profile(email));
  } catch {
    send(400, "تعذّر إتمام الطلب");
  }
}
