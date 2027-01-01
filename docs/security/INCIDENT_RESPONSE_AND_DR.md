# Codiora Tech Incident Response, Detection & Disaster Recovery Plan

**Target:** `https://codioratech.com`  
**Owner:** Codiora Tech  
**Architecture:** Next.js `16.5.3` Pages Router on Vercel + Gemini API + Upstash Redis (recommended) + EmailJS  
**Important:** Never perform destructive recovery testing against production. All rotations, DNS updates, and Vercel production firewall changes require explicit owner approval.

---

## 1. Automated Attack Detection Matrix

Configure these alerts inside **Vercel Observability / Log Drains**, **Google Cloud Billing/Quota Alerts**, **Upstash Console**, and **EmailJS Dashboard**:

| Signal | Threshold (Suggested) | Severity | Alert Destination | Investigation Step | Safe Auto-Response | False-Positive Check |
| --- | --- | --- | --- | --- | --- | --- |
| Traffic spike on `/api/chat` | `> 5×` 1-hr baseline or `> 150 req / 5 min` | High | Owner email / Slack webhook | Inspect top IPs, User-Agents, status codes in Vercel Logs | Vercel WAF rate limit rule | Check if linked from viral post / launch |
| `api.chat` `rate_limit_hit` burst | `> 20` events / 5 min | Medium | Owner email / Slack | Review structured JSON logs (`scope: 'api.chat'`) | Existing `429` per-IP throttle | Office/university shared NAT IP |
| `api.chat` `daily_cap_hit` | `>= 1` event | High | Owner email (immediate) | Confirm Upstash is active & check `GEMINI_API_KEY` usage | Fails closed (`429`) to protect billing | Legitimate heavy demo day |
| `api.chat` `origin_blocked` | `> 15` events / 10 min | Medium | Security log / daily digest | Check referrer/origin pattern | Existing `403` block | Preview URL domain mismatch |
| `api.chat` `rate_limit_backend_error` | `> 3` events / 5 min | High | Owner email | Verify Upstash Redis status & env vars | Auto-fallback to strict `5/min` per instance | Planned Upstash maintenance |
| `5xx` / `upstream_timeout` surge | `> 5%` of `/api/chat` calls over 5 min | High | Owner email | Check Google Gemini status page & Vercel function logs | Graceful `502`/`504` fallback message | Transient upstream `503` |
| Gemini quota / spend anomaly | `>= 50%` & `>= 80%` daily budget | Critical | Google Cloud Billing alert | Verify if traffic is real or abused | Hard quota cap in Google Cloud Console | Planned QA test |
| EmailJS sudden volume | `> 50` emails / day | Medium | EmailJS dashboard / inbox | Inspect subject/IP patterns, verify domain allowlist | Pause template / rotate template ID | Marketing campaign launch |

---

## 2. Incident Response Playbooks

Standard lifecycle: **Preparation → Detection → Triage → Containment → Investigation → Eradication → Recovery → Post-Incident**.

### Playbook A: DDoS / Traffic Overload
1. **Detect:** Spike in Vercel requests, bandwidth, serverless invocations, or `5xx` latency.
2. **Triage:** Separate static page traffic (CDN-absorbed) from `/api/chat` serverless load.
3. **Contain:** Enable **Vercel Attack Challenge Mode** (Firewall settings); add temporary WAF rate limit / geo or IP-block rule on `/api/chat`.
4. **Investigate:** Export Vercel Firewall logs; identify top ASNs, paths, and user agents.
5. **Eradicate / Harden:** Convert any abusive rule into permanent scoped WAF rate limiting; ensure Upstash Redis is active.
6. **Recover:** Gradually disable Attack Challenge Mode once traffic stabilizes for `>= 30 min`; confirm P95 latency normalizes.
7. **Post-Incident:** Record peak RPS, cost impact, mitigation time, and rule tuning.

### Playbook B: Application-Layer Abuse (`/api/chat` Cost Exhaustion)
1. **Detect:** `daily_cap_hit`, Gemini billing alert, or sustained `429` burst.
2. **Contain:** Temporarily unset/disable `GEMINI_API_KEY` on Vercel (or set Gemini quota to `0`) so `/api/chat` cleanly returns `503` without affecting the rest of the website.
3. **Investigate:** Filter Vercel logs for `event: "rate_limit_hit"` / `"invalid_payload"` / `"upstream_timeout"`.
4. **Eradicate:** Confirm `UPSTASH_REDIS_REST_URL` & `TOKEN` are set; tighten sliding window if needed; block offending IPs via Vercel WAF.
5. **Recover:** Re-enable API key with a lower daily hard cap in Google Cloud Console and monitor `1 hr`.

### Playbook C: Contact Form Spam (EmailJS)
1. **Detect:** Flood of bot emails or EmailJS quota alert.
2. **Contain:** Pause or restrict template in EmailJS dashboard; enable EmailJS reCAPTCHA/Turnstile + Domain Allowlist (`https://codioratech.com`).
3. **Investigate:** Review timestamps and shared spam phrases (honeypot/timing checks only stop browser-level scripts, not direct API replays).
4. **Eradicate:** Rotate EmailJS `TEMPLATE_ID` / `SERVICE_ID` if directly replayed; consider migrating forms behind a server-side Next.js API route with Upstash rate limiting + Turnstile verification.
5. **Recover:** Test one legitimate submission on `/contact` and confirm inbox delivery.

### Playbook D: Secret Leakage (e.g., `GEMINI_API_KEY` or Upstash Token)
1. **Detect:** `scan-secrets.js`, GitHub Push Protection, or provider abuse alert.
2. **Contain (Immediate — Do Not Wait for Code Fix):**
   - **Gemini:** Revoke/delete key in **Google AI Studio / Google Cloud Console** → issue replacement with API restriction (Generative Language API only) + quota cap.
   - **Upstash:** Reset `UPSTASH_REDIS_REST_TOKEN` in **Upstash Console**.
   - **EmailJS:** Rotate Service/Template IDs if abused (public key alone is low-severity with domain allowlist).
3. **Investigate:** Review provider usage logs from leak timestamp to revocation timestamp.
4. **Eradicate:** Update Vercel Production/Preview env vars and `.env.local`; run `node scripts/scan-full-githistory.js`. Only rewrite git history (`git-filter-repo`) with explicit owner approval + force-push coordination.
5. **Recover:** Redeploy on Vercel; verify `/api/chat` works and zero old keys authenticate.

### Playbook E: Credential Compromise (GitHub, Vercel, DNS, Google, Upstash)
1. **Contain:** Sign out all active sessions; rotate account password; revoke suspicious OAuth apps, API tokens, and SSH/deploy keys.
2. **Investigate:** Inspect GitHub Security Log, Vercel Team Activity Log, and DNS audit history for unauthorized commits, env edits, domains, or collaborators.
3. **Eradicate:** Remove unauthorized collaborators/webhooks; enforce **hardware key / TOTP 2FA** on all accounts.
4. **Recover:** Rotate downstream app secrets (`GEMINI_API_KEY`, Upstash token) since compromised Vercel/GitHub accounts could read them.

### Playbook F: Upstash Redis Exposure / Outage
1. **Detect:** `rate_limit_backend_error` logs or Upstash status incident.
2. **Contain:** App automatically degrades to strict per-instance `5 req/min` fallback (`failClosedMap`) without crashing.
3. **Eradicate / Recover:** If exposed, rotate REST token immediately and flush unexpected keys; verify Vercel env vars and confirm `X-RateLimit-Limit` headers return on `/api/chat`.

### Playbook G: Dependency / Supply-Chain Compromise
1. **Detect:** `npm audit`, GitHub Dependabot alert, or CI failure in `.github/workflows/security.yml`.
2. **Contain:** Pause production deploys; review advisory reachability (build-time vs runtime vs client bundle).
3. **Eradicate:** Pin safe patched version in `package.json`, regenerate `package-lock.json`, run `npm ci && npm run build && npm run test:smoke`.
4. **Recover:** Deploy patched build; monitor errors and check if compromised package could access CI/build secrets (rotate if yes).

### Playbook H: Accidental Bad Deployment
1. **Detect:** Broken build/runtime error, `5xx` spike, or Playwright regression failure.
2. **Contain / Recover:** Use **Vercel Instant Rollback** to the last verified healthy deployment (typically `< 1 min` RTO).
3. **Post-Incident:** Reproduce locally, add regression test, fix forward on a branch, merge after CI passes.

### Playbook I: External Provider Outage (Gemini / EmailJS / Vercel)
1. **Detect:** Provider status page or elevated `502`/`504` / client form errors.
2. **Degrade Gracefully:** Verify `/api/chat` shows friendly fallback (`contact@codioratech.com`) and contact form displays direct email fallback without breaking static pages.
3. **Monitor & Close:** Re-verify live responses once provider reports resolved.

---

## 3. Disaster Recovery Plan

Because Codiora Tech is **stateless with no database**, recovery is fast, deterministic, and Git + Vercel driven.

### Recovery Objectives
| Scenario | Target RTO | Target RPO |
| --- | --- | --- |
| Bad deployment rollback (Vercel Instant Rollback) | `< 5 minutes` | `0` (immutable previous build) |
| Chatbot secret rotation & redeploy | `< 15 minutes` | `0` |
| Full site rebuild from GitHub repository | `< 30 minutes` | Last pushed commit |
| Full DNS / hosting migration to backup host | `< 2–4 hours` | Last pushed commit + env vault |

### Backup & Retention Standards
- **Source Code & Assets:** Primary on GitHub (`CodioraTech/Codiora-Tech`) + periodic encrypted offline/secondary mirror bundle (`git bundle create`). Retain full commit history.
- **Environment Variables:** Store an encrypted copy of current production variable **names & values** in a password manager (e.g., 1Password / Bitwarden) — **never** in Git, Drive plain-text docs, or chat logs.
- **DNS Zone Export:** Keep a dated export of `codioratech.com` DNS records (A/CNAME/MX/SPF/DKIM/DMARC/TXT) updated whenever records change.
- **Upstash Redis:** Ephemeral rate-limit counters only (no business data stored); zero restore required beyond reprovisioning env vars.

### Quarterly Restore Drill (Non-Production)
1. Clone repository into a fresh empty folder.
2. Verify `npm ci && npm run lint && npm run build` succeeds from scratch using `.env.example` (test keys only).
3. Verify encrypted env-var inventory in password manager matches all keys in `.env.example`.
4. Confirm previous healthy Vercel production deployment is available for Instant Rollback.
5. Run `node scripts/validate-sitemap.js` and Playwright smoke suite against the fresh staging/local build.

---

## 4. Vercel & External Dashboard Checklist (Owner Action Required)

These settings live outside the repository and **could not be verified locally**:

1. **Vercel Project Settings → Environment Variables:**
   - Confirm `GEMINI_API_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` are set in **Production** (and separate keys/DBs in **Preview/Staging**).
   - Confirm NO private keys are prefixed with `NEXT_PUBLIC_`.
2. **Vercel Firewall / WAF:**
   - Enable Vercel Managed Rules / DDoS mitigation defaults.
   - Add a Firewall rate limit rule on `POST /api/chat` (e.g., `20 req / 60s` per IP → challenge/block) as edge defense ahead of serverless execution.
   - Enable **Deployment Protection (Vercel Authentication)** on Preview deployments so staging URLs are not indexed or abused publicly.
3. **Google Cloud Console / AI Studio:**
   - Confirm historical May 18 key (`AIzaSyCc5zDq...`, commits `52cbe92d` / `860748b3`) is **revoked/deleted**.
   - Restrict active `GEMINI_API_KEY` to **Generative Language API** only and configure daily request/budget caps + billing alerts.
4. **EmailJS Dashboard:**
   - Enable **Domain Allowlist** (`https://codioratech.com`).
   - Enable built-in **reCAPTCHA / Cloudflare Turnstile** protection on the contact template.
5. **DNS / Email Security (`codioratech.com`):**
   - Verify **SPF**, **DKIM**, and **DMARC** (`p=quarantine` or `p=reject` after monitoring) records are published to prevent email spoofing.
   - Verify **CAA** record restricts certificate issuance appropriately and domain registrar lock + 2FA are enabled.
6. **GitHub Repository Settings:**
   - Enable **Secret Scanning** & **Push Protection**, **Dependabot alerts**, and **Branch Protection** on `main` requiring `.github/workflows/security.yml` to pass.

---

## 5. Production Readiness Checklist

- [ ] `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` configured in Vercel Production & verified via `X-RateLimit-Limit` header
- [ ] Old May 18 Google API key confirmed revoked in Google Cloud / AI Studio
- [ ] Active Gemini key restricted with billing & quota caps
- [ ] EmailJS Domain Allowlist + CAPTCHA enabled
- [ ] Vercel Preview Deployment Protection enabled
- [ ] GitHub Actions `security.yml` passing on `main`
- [ ] SPF / DKIM / DMARC verified for `codioratech.com`
- [ ] Encrypted backup of env vars & DNS zone stored in password manager
- [ ] `package.json` `"latest"` tags pinned in maintenance PR
- [ ] Owner decision on deleting stray tracked `h origin main` and unused root scripts
