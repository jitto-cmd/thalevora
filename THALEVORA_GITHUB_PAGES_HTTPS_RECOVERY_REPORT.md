# THALÉVORA — GitHub Pages Custom Domain Recovery Report

- **Date:** 2026-12-29
- **Scope:** Read-only investigation plus the founder-authorized recovery of the GitHub Pages custom domain `thalevora.com` for repo `jitto-cmd/thalevora` (branch `main`).
- **Strict restrictions observed (all respected):** no Cloudflare DNS modifications, no MX/SPF/DKIM/DMARC changes, no nameserver changes, no source-code changes, no commits or pushes.
- **Deliverable of this task:** this report only. No corrective action beyond the authorized remove/re-add of the custom domain was performed.

## Executive summary

Pre-execution checks passed:

- DNS (via both Cloudflare authoritative nameservers `sergi.ns.cloudflare.com` / `zara.ns.cloudflare.com`, and via public resolvers 1.1.1.1 / 8.8.8.8) is correct: the apex `thalevora.com` has only the four GitHub Pages A records and the four GitHub Pages AAAA records; `www.thalevora.com` is a CNAME to `jitto-cmd.github.io`. No non-GitHub A/AAAA, no stray CNAME, no CAA, no DS/DNSSEC.
- `http://thalevora.com/` and `http://www.thalevora.com/` both return `200` and serve the THALÉVORA homepage (approved site content).
- Current Pages configuration: `cname: thalevora.com`, `build_type: workflow`, `source: {branch: main, path: /}`, `public: true`, `https_enforced: false`, no certificate.
- Cloudflare email routing is operational (MX + SPF + DMARC present); no email records were touched.
- The GitHub Pages health endpoint, however, still reports a stale `NotServedByPagesError` for both the apex and the www (`is_pointed_to_github_pages_ip: false`, `is_non_github_pages_ip_present: true`, `is_served_by_pages: false`, `is_https_eligible: false`), even though DNS and live HTTP serving are correct.

Authorized recovery was executed (remove custom domain → wait 60 s → re-add custom domain). After re-adding, the health endpoint **remained unchanged** (identical stale values). Per the instruction "Do not repeat the remove/re-add operation if the health endpoint remains unchanged", the operation was not repeated.

Certificate provisioning did **not** complete: the Pages site object has no `https_certificate`, the health endpoint reports `is_https_eligible: false`, and the TLS certificate presented for `thalevora.com` is GitHub's default Pages certificate (wildcard `*.github.com` / `*.github.io` / `*.githubusercontent.com`, `github.com`, `github.io`, `githubusercontent.com`) — it is not valid for `thalevora.com`.

**HTTPS activation was therefore not performed** (it is only allowed once GitHub confirms the certificate is issued and the custom domain is HTTPS-eligible). The issue is **not fixed** and this report does not claim completion.

---

## 1) Pre-execution checks

### 1.1 DNS — verified on both Cloudflare authoritative nameservers and public resolvers

| Name | Type | Value | Consistency |
|---|---|---|---|
| `thalevora.com` | A | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` | sergi = zara = 1.1.1.1 = 8.8.8.8 |
| `thalevora.com` | AAAA | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` | sergi = zara = 1.1.1.1 = 8.8.8.8 |
| `www.thalevora.com` | CNAME | `jitto-cmd.github.io` | sergi = zara = 1.1.1.1 = 8.8.8.8 |
| `thalevora.com` | MX | `route1.mx.cloudflare.net` (pref 11), `route3.mx.cloudflare.net` (pref 34), `route2.mx.cloudflare.net` (pref 44) | sergi = zara |
| `thalevora.com` | TXT | `v=spf1 include:_spf.mx.cloudflare.net ~all` | sergi = zara |
| `_dmarc.thalevora.com` | TXT | `v=DMARC1; p=reject` | sergi = zara |
| — | CAA / DS / DNSSEC | none observed | — |

No non-GitHub A/AAAA record exists on the apex; no conflicting CNAME; no CAA; no DS at the parent zone.

### 1.2 HTTP checks

| URL | Result |
|---|---|
| `http://thalevora.com/` | `200`; HTML title `THALÉVORA - A world of art. A world of stories.`; content contains the approved work `The Pearl Legacy` and `og-image.jpg`; no `mailto:` and no `hello@thalevora.com` |
| `http://www.thalevora.com/` | `200`; same THALÉVORA homepage (title identical) |

### 1.3 Current GitHub Pages configuration (before recovery)

`gh api repos/jitto-cmd/thalevora/pages`:

```json
{"url":"https://api.github.com/repos/jitto-cmd/thalevora/pages","status":null,"cname":"thalevora.com","custom_404":false,"html_url":"http://thalevora.com/","build_type":"workflow","source":{"branch":"main","path":"/"},"public":true,"protected_domain_state":null,"pending_domain_unverified_at":null,"https_enforced":false}
```

Key values: `cname: thalevora.com`, `build_type: workflow`, `source: {branch: main, path: /}`, `public: true`, `https_enforced: false`, no `https_certificate`.

### 1.4 Current Pages health endpoint response (before recovery)

`gh api repos/jitto-cmd/thalevora/pages/health` (first call may return `202 Accepted` with an empty body; the background task result is returned on the next call).

Apex (`domain`) and alt domain (`www`) — both report the same stale conclusion:

- `dns_resolves: true`, `is_a_record: true` (apex), `should_be_a_record: true`, `is_valid_domain: true`, `is_apex_domain: true` (apex)
- `is_pointed_to_github_pages_ip: false`
- `is_non_github_pages_ip_present: true`
- `is_served_by_pages: false`
- `is_valid: false`
- `reason`: `"Domain does not resolve to the GitHub Pages server. ... (NotServedByPagesError)"`
- `responds_to_https: true`, `enforces_https: false`, `is_https_eligible: false`, `caa_error: null`
- www: `has_cname_record: true`, `is_a_record: false`, `is_cname_to_github_user_domain: false`, `is_cname_to_pages_dot_github_dot_com: false`

Representative full response (apex + alt_domain), identical before and after the recovery actions:

```json
{"domain":{"host":"thalevora.com","uri":"http://thalevora.com/","nameservers":"default","dns_resolves":true,"is_proxied":false,"is_cloudflare_ip":false,"is_fastly_ip":false,"is_old_ip_address":false,"is_a_record":true,"has_cname_record":false,"has_mx_records_present":true,"is_valid_domain":true,"is_apex_domain":true,"should_be_a_record":true,"is_cname_to_github_user_domain":false,"is_cname_to_pages_dot_github_dot_com":false,"is_cname_to_fastly":false,"is_pointed_to_github_pages_ip":false,"is_non_github_pages_ip_present":true,"is_pages_domain":false,"is_served_by_pages":false,"is_valid":false,"reason":"Domain does not resolve to the GitHub Pages server. For more information, see <a href="https://docs.github.com/articles/setting-up-a-custom-domain-with-github-pages/">documentation</a> (NotServedByPagesError).","responds_to_https":true,"enforces_https":false,"https_error":null,"is_https_eligible":false,"caa_error":null},"alt_domain":{"host":"www.thalevora.com","uri":"http://www.thalevora.com/","nameservers":"default","dns_resolves":true,"is_proxied":false,"is_cloudflare_ip":false,"is_fastly_ip":false,"is_old_ip_address":false,"is_a_record":false,"has_cname_record":true,"has_mx_records_present":true,"is_valid_domain":true,"is_apex_domain":false,"should_be_a_record":true,"is_cname_to_github_user_domain":false,"is_cname_to_pages_dot_github_dot_com":false,"is_cname_to_fastly":false,"is_pointed_to_github_pages_ip":false,"is_non_github_pages_ip_present":true,"is_pages_domain":false,"is_served_by_pages":false,"is_valid":false,"reason":"Domain does not resolve to the GitHub Pages server. For more information, see <a href="https://docs.github.com/articles/setting-up-a-custom-domain-with-github-pages/">documentation</a> (NotServedByPagesError).","responds_to_https":true,"enforces_https":false,"https_error":null,"is_https_eligible":false,"caa_error":null}}
```

### 1.5 Cloudflare email routing (confirmed intact, not modified)

- MX: `route1/2/3.mx.cloudflare.net` (Cloudflare Email Routing)
- TXT: `v=spf1 include:_spf.mx.cloudflare.net ~all`
- TXT `_dmarc`: `v=DMARC1; p=reject`
- DKIM records: none observed (unchanged)

---

## 2) Authorized recovery actions (performed)

Per the authorization: remove `thalevora.com` from the GitHub Pages custom-domain setting, wait 60 seconds, re-add `thalevora.com`.

> API reference: "Update information about a GitHub Pages site" (`PUT /repos/{owner}/{repo}/pages`) documents: **`cname` (string or null) — "Sending a `null` value will remove the custom domain."**

### Step 1 — Remove the custom domain

Request body:

```json
{"cname":null,"build_type":"workflow","source":{"branch":"main","path":"/"}}
```

Result: `204 No Content`. Verified afterwards with `gh api repos/jitto-cmd/thalevora/pages`:

```json
{"url":"https://api.github.com/repos/jitto-cmd/thalevora/pages","status":null,"cname":null,"custom_404":false,"html_url":"https://jitto-cmd.github.io/thalevora/","build_type":"workflow","source":{"branch":"main","path":"/"},"public":true,"protected_domain_state":null,"pending_domain_unverified_at":null,"https_enforced":true}
```

(Note: `https_enforced` appeared as `true` in this intermediate response.)

### Step 2 — Wait 60 seconds

### Step 3 — Re-add the custom domain

Request: `PUT /repos/jitto-cmd/thalevora/pages` with form fields `cname=thalevora.com`, `build_type=workflow`, `source[branch]=main`, `source[path]=/`.

Result: `204 No Content`. Verified:

```json
{"url":"https://api.github.com/repos/jitto-cmd/thalevora/pages","status":null,"cname":"thalevora.com","custom_404":false,"html_url":"http://thalevora.com/","build_type":"workflow","source":{"branch":"main","path":"/"},"public":true,"protected_domain_state":null,"pending_domain_unverified_at":null,"https_enforced":false}
```

### Step 4/5 — Saved configuration and health endpoint query

Configuration after re-add: `cname: thalevora.com`, `build_type: workflow`, `source: {branch: main, path: /}`, `public: true`, `https_enforced: false`, `html_url: http://thalevora.com/`.

Health endpoint queried after re-add: **unchanged** from the pre-recovery state (identical stale values; see §1.4). Per the instruction not to repeat the remove/re-add operation if the health endpoint remains unchanged, no further remove/re-add was attempted.

---

## 3) Health endpoint after recovery (after)

The health endpoint still returns the same stale result for both the apex and the www (identical to §1.4): `is_pointed_to_github_pages_ip: false`, `is_non_github_pages_ip_present: true`, `is_served_by_pages: false`, `is_valid: false`, `reason: NotServedByPagesError`, `is_https_eligible: false`, `enforces_https: false`.

---

## 4) Certificate provisioning status

- Pages site object (`gh api repos/jitto-cmd/thalevora/pages`) contains **no** `https_certificate` field/value.
- Health endpoint: `is_https_eligible: false` for both apex and www.
- Direct TLS inspection of `https://thalevora.com/` (SNI `thalevora.com`) shows the peer certificate has these altnames only:

```
DNS:*.github.com, DNS:*.github.io, DNS:*.githubusercontent.com, DNS:github.com, DNS:github.io, DNS:githubusercontent.com
```

i.e. the default GitHub Pages certificate, **not** a certificate valid for `thalevora.com`. TLS verification fails with "Hostname/IP does not match certificate's altnames".

**Certificate provisioning has not been confirmed.**

---

## 5) HTTPS tests

| Test | Result |
|---|---|
| `https://thalevora.com/` with TLS verification | Fails: certificate does not match `thalevora.com` (wrong altnames) |
| `https://thalevora.com/` with verification disabled (`curl -k`) | `HTTP 200` (site content reachable over TLS, but served with the default GitHub cert) |
| `https://www.thalevora.com/` | `301` → `https://thalevora.com/` (apex) |
| `https://www.thalevora.com/` (follow redirect) | `200` on the apex URL (again, only with verification disabled would the content be seen; the certificate is not valid for the domain) |

`Enforce HTTPS` was **not** enabled (`https_enforced: false`), because GitHub has not confirmed the certificate issuance and HTTPS eligibility.

---

## 6) Root cause analysis (most consistent explanation)

- Current DNS is verifiably correct (see §1.1) and the site is verifiably served by GitHub Pages over HTTP at `http://thalevora.com/` and `http://www.thalevora.com/`.
- The GitHub Pages health endpoint, however, behaves as if the domain still pointed to the pre-cutover Hostinger parking IP (`2.57.91.91`): it reports `is_non_github_pages_ip_present: true` and `is_pointed_to_github_pages_ip: false`, i.e. it sees a non-GitHub IP. No non-GitHub IP exists in any authoritative/public DNS response.
- The most consistent explanation is a **stale/cached DNS view inside GitHub's health check** (cached from the pre-cutover parking state). The remove/re-add of the custom domain did not change the health output, so the stale health state persists.
- Because the health check reports the domain as not served by Pages, GitHub does not mark the custom domain as HTTPS-eligible and does not provision the certificate for `thalevora.com`.

Ruled out (by evidence): wrong/missing apex A/AAAA records, stray non-GitHub A/AAAA, conflicting CNAME, Cloudflare proxying, CAA blocking, DNSSEC/DS break, authoritative NS mismatch, DNS propagation failure, Pages build/deploy failure.

---

## 7) Restrictions compliance

- No Cloudflare DNS records were modified (A/AAAA/CNAME/MX/TXT/DMARC/DKIM unchanged).
- No nameserver changes.
- No source code changes; no commits; no pushes.
- No email routing changes.
- Only the authorized GitHub Pages setting operation was performed: remove `cname` (JSON null), wait 60 s, re-add `cname=thalevora.com` (with `build_type=workflow`, `source: {branch: main, path: /}`).

---

## 8) Final limitations / status

- Custom domain association on GitHub Pages: **set** (`cname: thalevora.com`).
- DNS: **correct** (apex A → GitHub Pages IPs; `www` CNAME → `jitto-cmd.github.io`).
- Site serving over HTTP: **works** at `http://thalevora.com/` and `http://www.thalevora.com/` (200, THALÉVORA homepage).
- Certificate for `thalevora.com`: **not issued**.
- HTTPS for `thalevora.com`: **not valid** (wrong certificate presented).
- `www` over HTTPS: redirects to the apex.
- Enforce HTTPS: **not enabled** (`https_enforced: false`).
- GitHub Pages health endpoint: **still stale/incorrect** (`NotServedByPagesError` for apex and www).
- Website content: unchanged (the approved THALÉVORA site from the previous deployment work).

## 9) Recommended next steps (for founder/CEO review)

1. Resolve the stale GitHub health check for `thalevora.com` (e.g., allow GitHub's cached DNS view to refresh, or contact GitHub Support to force a domain health re-check). Do not modify DNS — DNS is already correct.
2. Once the health endpoint reports `is_pointed_to_github_pages_ip: true`, `is_served_by_pages: true`, `is_valid: true` and `is_https_eligible: true` for the apex (and www), allow certificate issuance (GitHub provisions it automatically for a valid custom domain).
3. Then enable **Enforce HTTPS** via the Pages API (`https_enforced: true`) and verify `https://thalevora.com/` and `https://www.thalevora.com/` with a valid browser certificate, both serving the approved THALÉVORA website.

**This report does not claim the issue is fixed.** Certificate provisioning and HTTPS activation remain outstanding.
