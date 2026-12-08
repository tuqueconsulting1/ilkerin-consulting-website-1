// Launch checks for the DNS cutover (M9). Read-only: it only makes DNS lookups and HTTP requests.
//
//   node scripts/check-launch.mjs                 # check the live domain (before and after cutover)
//   node scripts/check-launch.mjs https://<project>.vercel.app   # dry run against the Vercel deployment
//
// Before cutover the "site" checks fail (the domain still serves WordPress); the email checks must
// already pass. After cutover everything should pass.
import dns from "node:dns/promises";

const DOMAIN = "ilkerinconsulting.com";
const MAIL_SERVER_IP = "102.212.246.83"; // Truehost cPanel server that receives the firm's email
const target = (process.argv[2] ?? `https://${DOMAIN}`).replace(/\/$/, "");
const live = target === `https://${DOMAIN}`;

let failures = 0;
const ok = (msg) => console.log(`  ✓ ${msg}`);
const bad = (msg) => { failures++; console.log(`  ✗ ${msg}`); };
const check = (cond, pass, fail = pass) => (cond ? ok(pass) : bad(fail));

async function resolve(fn, ...args) {
  try { return await fn(...args); } catch { return []; }
}
async function get(url, opts = {}) {
  return fetch(url, { redirect: "manual", signal: AbortSignal.timeout(20000), ...opts });
}

// --- Email: must stay on the mail server no matter where the website points -------------------
console.log("\nEmail DNS");
const mx = await resolve(dns.resolveMx, DOMAIN);
for (const m of mx) {
  const ips = await resolve(dns.resolve4, m.exchange);
  check(
    ips.includes(MAIL_SERVER_IP) && m.exchange !== DOMAIN,
    `MX ${m.exchange} → ${ips.join(", ")}`,
    `MX ${m.exchange} → ${ips.join(", ") || "no address"} (should be mail.${DOMAIN} → ${MAIL_SERVER_IP}, not the bare domain)`,
  );
}
if (!mx.length) bad("no MX record");
const mailIps = await resolve(dns.resolve4, `mail.${DOMAIN}`);
const mailCname = await resolve(dns.resolveCname, `mail.${DOMAIN}`);
check(
  mailIps.includes(MAIL_SERVER_IP) && !mailCname.length,
  `mail.${DOMAIN} is an A record → ${MAIL_SERVER_IP}`,
  `mail.${DOMAIN} ${mailCname.length ? `is an alias of ${mailCname[0]} (it would follow the website to Vercel)` : `→ ${mailIps.join(", ") || "nothing"}`}; needs an A record to ${MAIL_SERVER_IP}`,
);
const spf = (await resolve(dns.resolveTxt, DOMAIN)).map((r) => r.join("")).filter((t) => t.startsWith("v=spf1"));
check(spf.length === 1, "one SPF record", `${spf.length} SPF records (need exactly one)`);
if (spf[0]) {
  check(
    spf[0].includes(`ip4:${MAIL_SERVER_IP}`) || spf[0].includes(`a:mail.${DOMAIN}`),
    `SPF names the mail server explicitly: ${spf[0]}`,
    `SPF relies on the website's address (+a): ${spf[0]}. Add ip4:${MAIL_SERVER_IP} before cutover.`,
  );
}
const dmarc = (await resolve(dns.resolveTxt, `_dmarc.${DOMAIN}`)).map((r) => r.join(""));
check(dmarc.some((t) => t.startsWith("v=DMARC1")), "DMARC record present");
for (const host of ["webmail", "cpanel"]) {
  const ips = await resolve(dns.resolve4, `${host}.${DOMAIN}`);
  check(ips.includes(MAIL_SERVER_IP), `${host}.${DOMAIN} → ${MAIL_SERVER_IP}`, `${host}.${DOMAIN} → ${ips.join(", ") || "nothing"}`);
}

// --- Website ------------------------------------------------------------------------------------
console.log(`\nWebsite (${target})`);
const home = await get(target + "/");
const html = home.status === 200 ? await home.text() : "";
check(home.status === 200, "home page 200", `home page ${home.status}`);
check(!/wp-content|wordpress/i.test(html), "serving the new site (no WordPress markup)", "still serving WordPress");
check(home.headers.get("x-vercel-id") !== null, "served by Vercel", "not served by Vercel");
check(/<link rel="canonical" href="https:\/\/ilkerinconsulting\.com\/?"/.test(html), "canonical URL is https://ilkerinconsulting.com", "canonical URL missing or wrong (check NEXT_PUBLIC_SITE_URL)");
check((home.headers.get("strict-transport-security") ?? "").includes("max-age"), "HSTS header present");

if (live) {
  const www = await get(`https://www.${DOMAIN}/about`);
  check(
    [301, 308].includes(www.status) && www.headers.get("location")?.startsWith(`https://${DOMAIN}/about`),
    "www redirects permanently to the bare domain",
    `www → ${www.status} ${www.headers.get("location") ?? ""}`,
  );
  const http = await get(`http://${DOMAIN}/`);
  check([301, 308].includes(http.status) && http.headers.get("location")?.startsWith("https://"), "http redirects to https", `http → ${http.status}`);
}

const robots = await (await get(target + "/robots.txt")).text();
check(!/Disallow: \/\s*$/m.test(robots) && robots.includes("Sitemap:"), "robots.txt allows indexing and lists the sitemap", "robots.txt blocks everything (is VERCEL_ENV production?)");
const sitemap = await get(target + "/sitemap.xml");
const sm = sitemap.status === 200 ? await sitemap.text() : "";
check(sm.includes(`<loc>https://${DOMAIN}/`), "sitemap.xml uses the production domain", `sitemap.xml ${sitemap.status} or wrong domain`);
check((await get(target + "/feed.xml")).status === 200, "RSS feed 200");
const admin = await get(target + "/admin/login");
check(admin.status === 200 && (admin.headers.get("x-robots-tag") ?? "").includes("noindex"), "admin login reachable and noindex", `admin login ${admin.status}`);

// A sample of old WordPress URLs (full list is in milestone.md, M8). The main pages keep their addresses.
const old = {
  "/about-us/": "/about-us",
  "/our-capabilities/": "/our-capabilities",
  "/contacts/": "/contacts",
  "/blog/": "/blog",
  "/2024/06/23/pricing-for-digital-financila-products/": "/blog/pricing-for-digital-financial-products",
  "/2024/08/02/navigating-taxes-for-digital-credit-providers/": "/blog/navigating-taxes-for-digital-credit-providers",
  "/category/tax-and-compliance/": "/blog/category/tax-and-compliance",
  "/feed/": "/feed.xml",
};
for (const [from, to] of Object.entries(old)) {
  let url = target + from;
  const hops = [];
  for (let i = 0; i < 5; i++) {
    const r = await get(url);
    hops.push(r.status);
    if (r.status < 300 || r.status >= 400) break;
    url = new URL(r.headers.get("location"), url).href;
  }
  const permanent = hops.slice(0, -1).every((s) => s === 301 || s === 308);
  check(hops.at(-1) === 200 && permanent && new URL(url).pathname === to, `${from} → ${to}`, `${from} → ${new URL(url).pathname} [${hops.join(" → ")}]`);
}

console.log(failures ? `\n${failures} check(s) failed.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
