# THALÉVORA — GitHub Pages DNS / HTTPS Diagnostic Report

- **Date:** 2026-12-29 14:51:23 +03:00
- **Scope:** Read-only investigation (no DNS, repo, Pages settings, or code changes made)
- **Repo:** `jitto-cmd/thalevora` (branch `main`)
- **Custom domain (Pages):** `thalevora.com`
- **DNS provider (per assignment):** Cloudflare (`sergi.ns.cloudflare.com`, `zara.ns.cloudflare.com`)
- **Investigator:** automated read-only diagnostic run

## Executive summary

Public DNS is **correct and consistent** across both authoritative Cloudflare nameservers and public resolvers (1.1.1.1, 8.8.8.8): the apex publishes only the four GitHub Pages A/AAAA records and `www` is a CNAME to `jitto-cmd.github.io`. No non-GitHub A/AAAA, no conflicting CNAME, no CAA, no DNSSEC/DS.

The live domain is **already being served by GitHub Pages over HTTP** (independently verified: `http://thalevora.com/` and `http://www.thalevora.com/` both return `200` with the THALÉVORA homepage). HTTPS fails because GitHub has not issued a certificate (`https_certificate: null`, `https_enforced: false`).

GitHub's Pages health endpoint, however, still reports a stale `NotServedByPagesError` for both apex and `www` (`is_pointed_to_github_pages_ip: false`, `is_non_github_pages_ip_present: true`, `is_served_by_pages: false`, `is_https_eligible: false`). This is inconsistent with observed DNS and with the live HTTP response. The most probable cause is a **stale/cached GitHub Pages domain-health check** that still reflects the pre-cutover Hostinger parking IP (`2.57.91.91`) and has not yet re-validated against the current Cloudflare records. The stale health state is blocking HTTPS eligibility/certificate provisioning.

**The issue is not fixed.** No corrective action was taken (read-only). CEO/founder authorization is required before any corrective action.

---

## 1) GitHub Pages configuration (read-only)

`gh api repos/jitto-cmd/thalevora/pages`:

```json
{
  "cname": "thalevora.com",
  "https_enforced": false,
  "https_certificate": null,
  "build_type": "workflow",
  "status": null,
  "html_url": "http://thalevora.com/",
  "public": true,
  "source": { "branch": "main", "path": "/" },
  "protected_domain_state": null,
  "pending_domain_unverified_at": null
}
```

Notes:
- Pages is enabled and built via GitHub Actions (`build_type=workflow`).
- Custom domain is set to `thalevora.com`.
- No certificate exists; HTTPS not enforced.
- `pages/builds/latest` returns 404 (expected for workflow-built Pages).

## 2) GitHub Pages health endpoint (evidence)

`gh api repos/jitto-cmd/thalevora/pages/health` (captured 2026-12-29):

### Apex (`thalevora.com`)
- `dns_resolves: true`, `is_a_record: true`, `should_be_a_record: true`, `is_apex_domain: true`
- `is_pointed_to_github_pages_ip: false`
- `is_non_github_pages_ip_present: true`
- `is_served_by_pages: false`
- `is_valid: false`
- `reason`: "Domain does not resolve to the GitHub Pages server..." (`NotServedByPagesError`)
- `is_proxied: false`, `is_cloudflare_ip: false`, `is_fastly_ip: false`, `is_old_ip_address: false`
- `responds_to_https: true`, `enforces_https: false`, `https_error: null`
- `is_https_eligible: false`
- `caa_error: null`
- `has_mx_records_present: true`

### www (`www.thalevora.com`)
- `dns_resolves: true`, `has_cname_record: true`, `is_a_record: false`, `is_apex_domain: false`
- `is_cname_to_github_user_domain: false`, `is_cname_to_pages_dot_github_dot_com: false`
- `is_pointed_to_github_pages_ip: false`
- `is_non_github_pages_ip_present: true`
- `is_served_by_pages: false`
- `is_valid: false`
- `reason`: `NotServedByPagesError` (same as apex)
- `responds_to_https: true`, `https_error: null`, `is_https_eligible: false`, `caa_error: null`

**Interpretation:** GitHub's checker believes a non-GitHub IP is present for both apex and www. That contradicts current authoritative/public DNS (Section 3) and contradicts live HTTP serving (Section 5).

## 3) DNS evidence (authoritative + public)

Queried read-only via `Resolve-DnsName -DnsOnly` against `sergi.ns.cloudflare.com`, `zara.ns.cloudflare.com`, `1.1.1.1`, `8.8.8.8`. CAA queried via Cloudflare DoH (`https://1.1.1.1/dns-query?name=thalevora.com&type=CAA`, Accept: `application/dns-json`).

### 3.1 Authoritative nameservers (both agree)

**`sergi.ns.cloudflare.com` and `zara.ns.cloudflare.com` returned identical records** (same SOA serial `2424030085`, mname `sergi.ns.cloudflare.com`, rname `dns.cloudflare.com`):

| Name | Type | Value | TTL |
|---|---:|---|---:|
| `thalevora.com` | A | `185.199.108.153` | 300 |
| `thalevora.com` | A | `185.199.109.153` | 300 |
| `thalevora.com` | A | `185.199.110.153` | 300 |
| `thalevora.com` | A | `185.199.111.153` | 300 |
| `thalevora.com` | AAAA | `2606:50c0:8000::153` | 300 |
| `thalevora.com` | AAAA | `2606:50c0:8001::153` | 300 |
| `thalevora.com` | AAAA | `2606:50c0:8002::153` | 300 |
| `thalevora.com` | AAAA | `2606:50c0:8003::153` | 300 |
| `thalevora.com` | MX | `11 route1.mx.cloudflare.net` | 300 |
| `thalevora.com` | MX | `34 route3.mx.cloudflare.net` | 300 |
| `thalevora.com` | MX | `44 route2.mx.cloudflare.net` | 300 |
| `thalevora.com` | TXT | `"v=spf1 include:_spf.mx.cloudflare.net ~all"` | 300 |
| `thalevora.com` | NS | `sergi.ns.cloudflare.com`, `zara.ns.cloudflare.com` | 86400 |
| `thalevora.com` | SOA | serial `2424030085` | 1800 |
| `www.thalevora.com` | CNAME | `jitto-cmd.github.io` | 300 |
| `_dmarc.thalevora.com` | TXT | `"v=DMARC1; p=reject"` | 300 |

No other A/AAAA records for apex. No A/AAAA directly on `www` (only CNAME). No `CAA` record found.

### 3.2 Public resolvers

- **1.1.1.1 (Cloudflare):** same A/AAAA/MX/TXT/NS/SOA/CNAME/DMARC values as authoritative (lower cached TTLs observed, e.g. A TTL=39). `www` resolved as CNAME `jitto-cmd.github.io` → GitHub Pages A/AAAA.
- **8.8.8.8 (Google):** same A/AAAA/MX/TXT/NS/SOA/CNAME/DMARC values as authoritative (TTL=300). `www` resolved as CNAME `jitto-cmd.github.io` → GitHub Pages A/AAAA.

**DS (delegation / DNSSEC):** 1.1.1.1 and 8.8.8.8 both returned `com` SOA (NODATA) for `DS thalevora.com` — **no DS record at parent** (no DNSSEC delegation). Not a GitHub Pages blocker.

**CAA:** DoH response `{"Status":0,...,"Authority":[{"type":6 (SOA)...}]}` with **no Answer section** => no CAA record. Consistent with health `caa_error: null`.

### 3.3 Apex vs www comparison

| Check | Apex `thalevora.com` | www `www.thalevora.com` |
|---|---|---|
| Record type | A + AAAA (apex-correct) | CNAME -> `jitto-cmd.github.io` (correct) |
| Points to GitHub Pages IPs | Yes (only 185.199.108-111.153 / 2606:50c0:8000-8003::153) | Yes (via CNAME target) |
| Non-GitHub IP present | **No (DNS evidence)** | **No (DNS evidence)** |
| Cloudflare proxy | No (DNS-only, GH IPs returned; health `is_proxied:false`) | No |
| Consistent across sergi/zara/1.1.1.1/8.8.8.8 | Yes | Yes |
| GitHub health says pointed to GH IPs | **No (stale/inconsistent)** | **No (stale/inconsistent)** |

## 4) Conflicting / non-GitHub record check

- **Non-GitHub A/AAAA records:** none found on apex or www across all four resolvers.
- **Old Hostinger parking IP `2.57.91.91`:** NOT present in any authoritative/public DNS response.
- **CNAME conflict on apex:** none (apex has A/AAAA, no CNAME).
- **CNAME on www:** single CNAME to `jitto-cmd.github.io` (expected).
- **CAA:** none (no blocking CAA).
- **DNSSEC/DS:** no DS at parent (no broken DNSSEC; not blocking).
- **NS:** Cloudflare nameservers only (sergi/zara). No mixed Hostinger NS.

## 5) Live reachability (independent observation)

Real HTTP/HTTPS requests from this machine (no host-resolution override):

| URL | Result |
|---|---|
| `http://thalevora.com/` | **200**, 28044 bytes, title `THALÉVORA — A world of art. A world of stories.` |
| `http://www.thalevora.com/` | **200**, 28044 bytes, title `THALÉVORA — A world of art. A world of stories.` |
| `https://thalevora.com/` | **TLS failure**: `Could not establish trust relationship for the SSL/TLS secure channel` (no valid GitHub-issued cert yet) |

This confirms the domain is **actually served by the GitHub Pages deployment over HTTP**. The HTTPS failure is consistent with `https_certificate: null`.

## 6) Root cause (diagnosis)

**Root cause (evidence-based, high confidence): stale GitHub Pages domain-health validation state.**

- Current DNS is correct (Section 3) and the site is already served by Pages over HTTP (Section 5).
- GitHub health still reports the exact signature of the *old* Hostinger parking state (`is_non_github_pages_ip_present: true`, `is_pointed_to_github_pages_ip: false`, `NotServedByPagesError`) even though no non-GitHub IP exists in DNS.
- The domain previously resolved to Hostinger parking `2.57.91.91` (observed earlier in this session, before Cloudflare cutover). The health result is consistent with GitHub's checker having cached/last-seen that old A record and not yet revalidated after the Cloudflare DNS cutover propagated.
- Because health is not green, GitHub marks the domain not HTTPS-eligible and does not provision a Let's Encrypt certificate (`https_certificate: null`), which in turn blocks HTTPS and HTTPS enforcement.

**Ruled out:** wrong/missing A records, stray non-GitHub A/AAAA, wrong www CNAME, Cloudflare proxying, CAA blocking, DNSSEC/DS break, authoritative NS mismatch, DNS propagation failure at public resolvers, or a GitHub Pages build/deploy failure.

## 7) Certificate provisioning status

- `https_certificate`: `null`
- `https_enforced`: `false`
- `is_https_eligible` (health): `false` (stale health)
- `caa_error`: `null`
- Live HTTPS: fails (no trusted cert)
- **Blocked by:** stale domain-health state preventing HTTPS eligibility. Once health turns green, GitHub can provision the certificate (then HTTPS enforcement can be enabled).

## 8) Exact corrective action recommended (NO action taken)

> No corrective action was performed. The following is a recommendation for founder/CEO review only.

1. **Re-trigger GitHub Pages domain health / certificate provisioning** by removing and re-adding the custom domain `thalevora.com` in GitHub Pages settings (Repo → Settings → Pages → Custom domain). This forces a fresh health check against current DNS and typically unblocks certificate provisioning.
   - Equivalent API sequence (reference only, **not executed**): remove/re-set the Pages custom domain (`cname=thalevora.com`, `build_type=workflow`, source `main`/`/`) so GitHub revalidates the domain. **This is a GitHub Pages settings change and is forbidden without authorization.**
2. After health shows `is_pointed_to_github_pages_ip: true`, `is_served_by_pages: true`, `is_https_eligible: true` and certificate is issued, enable **Enforce HTTPS**.
3. Re-verify independently: `https://thalevora.com` and `https://www.thalevora.com` load the THALÉVORA site with a valid certificate.

**Least-risk alternative:** wait for GitHub's automatic health recheck to pick up propagated DNS (no change). Risk: delay is unpredictable; cert remains blocked until recheck passes.

## 9) Risks / impact

- **Website (current):** LIVE over HTTP (200) on apex and www; content correct. Users hitting HTTPS get a certificate/trust error.
- **Email (Cloudflare Email Routing):** MX = `route1/2/3.mx.cloudflare.net`, SPF `include:_spf.mx.cloudflare.net ~all`, DMARC `p=reject` (`_dmarc`). **No email DNS records were touched and none must be touched.** The recommended action (re-adding the custom domain in Pages) does not affect MX/TXT/DMARC/DKIM records in Cloudflare.
- **Risk of recommended action:** brief domain-verification/provisioning churn in Pages; transient "not verified"/cert-pending state while rechecking. No impact to DNS records themselves. Do **not** toggle Cloudflare proxy, do **not** touch email records.
- **Do not** delete/recreate DNS records; DNS is already correct.

## 10) CEO / founder authorization required?

**YES — CEO/founder authorization is required before any corrective action.**

Reason: the only effective corrective action is a GitHub Pages settings change (remove/re-add custom domain / re-trigger domain check, then enable HTTPS enforcement). The assignment explicitly forbids changing GitHub Pages settings, and the risk must be accepted by the founder. No DNS/email changes are recommended or needed.

## 11) Verification status

- DNS evidence: **verified** (sergi.ns.cloudflare.com, zara.ns.cloudflare.com, 1.1.1.1, 8.8.8.8 + DoH CAA).
- GitHub health: **verified** (raw API captured).
- Live HTTP serving: **verified** (apex + www 200, THALÉVORA content).
- Live HTTPS: **verified failing** (no cert).
- **Issue fixed:** **NO** (not claimed fixed; no corrective action taken).
