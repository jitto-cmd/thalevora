# THALÉVORA — GitHub Support Escalation: Custom Domain Health Check Stale / Certificate Not Provisioned

- **Date:** 2026-12-29
- **To:** GitHub Support (Pages / custom domains)
- **Repo:** `jitto-cmd/thalevora` (owner `jitto-cmd`, default branch `main`)
- **Custom domain (Pages):** `thalevora.com`
- **Issue:** The GitHub Pages domain health check for `thalevora.com` (and `www.thalevora.com`) still reports a stale `NotServedByPagesError` / `NotServedByGitHubPagesIP`-class failure even though the DNS is verifiably correct and the site is served over HTTP. As a result, the custom domain is not marked HTTPS-eligible and no certificate has been provisioned for `thalevora.com`.

## 1) Evidence summary

### 1.1 DNS (verified via `sergi.ns.cloudflare.com`, `zara.ns.cloudflare.com`, `1.1.1.1`, `8.8.8.8`)

- `thalevora.com` A: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (exactly the GitHub Pages IPs; no other A).
- `thalevora.com` AAAA: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` (exactly the GitHub Pages AAAA IPs).
- `www.thalevora.com` CNAME: `jito-cmd.github.io`.
- No CAA, no DS/DNSSEC.

### 1.2 Live behavior (independent of GitHub's health check)

- `http://thalevora.com/` → `200`, THALÉVORA homepage (approved site content).
- `http://www.thalevora.com/` → `200`, same homepage.
- The site is reachable over HTTP at the custom domain, i.e. the DNS change did take effect for routing.

### 1.3 GitHub Pages health endpoint (`GET /repos/jitto-cmd/thalevora/pages/health`)

For both the apex (`domain`) and the alt domain (`www`):

- `dns_resolves: true`, `is_a_record: true` (apex), `should_be_a_record: true`, `is_valid_domain: true`
- `is_pointed_to_github_pages_ip: false`
- `is_non_github_pages_ip_present: true`
- `is_served_by_pages: false`
- `is_valid: false`
- `reason`: `"Domain does not resolve to the GitHub Pages server. ... (NotServedByPagesError)"`
- `is_https_eligible: false`, `enforces_https: false`

### 1.4 Certificate status

- Pages site object has no `https_certificate`.
- TLS inspection of `https://thalevora.com/` (SNI `thalevora.com`) shows the default GitHub Pages certificate only:

```
DNS:*.github.com, DNS:*.github.io, DNS:*.githubusercontent.com, DNS:github.com, DNS:github.io, DNS:githubusercontent.com
```

i.e. not valid for `thalevora.com`.

## 2) Actions already performed (by the repo admin, not by GitHub Support)

Per founder authorization, the custom domain was removed and re-added in the GitHub Pages settings:

1. `PUT /repos/jitto-cmd/thalevora/pages` with `{"cname":null,"build_type":"workflow","source":{"branch":"main","path":"/"}}` → custom domain removed (`cname: null`).
2. Waited 60 seconds.
3. `PUT /repos/jitto-cmd/thalevora/pages` with `cname=thalevora.com`, `build_type=workflow`, `source: {branch: main, path: /}` → custom domain re-added (`cname: thalevora.com`).
4. Queried the health endpoint multiple times (including after the background task): the result remained the same stale values.

Per the task instruction, the remove/re-add was not repeated because the health endpoint remained unchanged.

## 3) What is ruled out

Wrong/missing apex A/AAAA records; stray non-GitHub A/AAAA; conflicting CNAME; Cloudflare proxying; CAA blocking; DNSSEC/DS break; authoritative NS mismatch; DNS propagation failure; Pages build/deploy failure.

## 4) Requested outcome

Please investigate why the Pages domain health check still reports the pre-cutover (non-GitHub) IP state for `thalevora.com`, and:

1. Re-run/refresh the domain health check for `thalevora.com` (and `www.thalevora.com`) against the current DNS.
2. Confirm the apex A/AAAA records point to the GitHub Pages IPs and that the site is served by Pages.
3. Provision the Let's Encrypt certificate for `thalevora.com` (and `www.thalevora.com`), and confirm the domain becomes HTTPS-eligible.

## 5) Notes

- No DNS records were modified by anyone in this investigation; DNS is already correct.
- Email routing records (MX/SPF/DMARC) were not touched and remain operational.
- Full investigation and recovery documentation: `THALEVORA_GITHUB_PAGES_HTTPS_RECOVERY_REPORT.md` (in the repo workspace directory).
