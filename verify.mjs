import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "msedge" });
async function verify() {
  try {
    const page = await browser.newPage({
      baseURL: "http://127.0.0.1:5173",
      viewport: { width: 1440, height: 940 },
    });
    page.on("pageerror", (e) => console.log("ERROR", e.message));
    page.on("console", (m) => {
      if (!m.text().includes("401") && m.type() === "error")
        console.log(m.text().slice(0, 140));
    });
    page.setDefaultTimeout(5000);
    await page.goto("/");
    await page.waitForSelector(".planet");
    const planets = await page
      .locator(".planet")
      .evaluateAll((a) => a.map((x) => x.pathname));
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 940 });
      if (width === 390) await page.getByLabel("القائمة").click();
      await page.getByRole("button", { name: "الكواكب", exact: true }).click();
      const links = page.locator('#planet-links a[href^="/planet/"]');
      const paths = await links.evaluateAll((items) =>
        items.map((item) => item.pathname),
      );
      if (paths.length !== 8 || paths.join() !== planets.join())
        throw Error("Incorrect planet links");
      const path = width === 390 ? "/planet/neptune" : "/planet/saturn";
      await page.locator('#planet-links a[href="' + path + '"]').click();
      await page.waitForURL("**" + path);
      await page.locator("#planet-links").waitFor({ state: "hidden" });
    }
    for (const path of ["/", "/sun", "/milky-way", "/about", ...planets]) {
      await page.goto(path);
      await page.waitForSelector("footer");
      await page.evaluate(() => document.fonts.ready);
      for (const width of [1440, 390]) {
        await page.setViewportSize({ width, height: 940 });
        const info = await page.evaluate(() => [
          document.body.scrollWidth,
          document.querySelector("h1")?.innerText,
          [...document.images].filter((x) => x.complete && !x.naturalWidth)
            .length,
        ]);
        if (info[0] > width || !info[1] || info[2])
          throw Error(path + " " + info.join(" "));
        if (["/", "/planet/saturn"].includes(path))
          await page.screenshot({
            path: (path === "/" ? "home" : "saturn") + width + ".png",
          });
      }
    }
    await page.goto("/");
    await page.getByRole("button", { name: "أورانوس" }).click();
    await page.locator('.goldButton[href="/planet/uranus"]').click();
    await page.waitForSelector("h1");
    await page.goto("/");
    if (process.argv.includes("--layouts")) return;
    const email = "test-" + Date.now() + "@example.invalid";
    const password = crypto.randomUUID();
    const form = page.locator("dialog form");
    const account = page
      .locator("header button")
      .filter({ hasText: /تسجيل الدخول|حسابي/ })
      .first();
    async function credentials(pass) {
      await form.locator("[name=email]").fill(email);
      await form.locator("[name=password]").fill(pass);
      await form.locator(".goldButton").click();
    }
    await account.click();
    await form.getByText("إنشاء حساب جديد").click();
    await credentials(password);
    const favorite = page.getByRole("button", { name: "المفضلة زحل" });
    await favorite.click();
    await page.waitForSelector(
      'button[aria-label="المفضلة زحل"][aria-pressed=true]',
    );
    await account.click();
    await form.locator(".goldButton").click();
    await favorite.waitFor({ state: "detached" });
    if (
      (
        await page.request.post("/api/account/favorite", {
          data: { id: "earth" },
        })
      ).status() !== 401
    )
      throw Error("Missing auth check");
    await account.click();
    await credentials("incorrect-password");
    await form.locator("[role=alert]").waitFor();
    await credentials(password);
    await favorite.waitFor();
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForSelector(
      'button[aria-label="المفضلة زحل"][aria-pressed=true]',
    );
    console.log("Account and favorites passed");
  } finally {
    await browser.close();
  }
}
await verify();
