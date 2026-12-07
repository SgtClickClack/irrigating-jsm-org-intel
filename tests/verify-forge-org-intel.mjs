import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildOrgIntelPayload,
  enrichRequesterContext,
  extractAbnFromText,
  extractBusinessDomain,
} from '../src/domain-intel.js';

const root = path.resolve(import.meta.dirname, '..');
const manifest = fs.readFileSync(path.join(root, 'manifest.yml'), 'utf8');

// 1. Verify official JSM Forge scopes only and zero banned PAT/internal calendar references
for (const requiredScope of [
  'read:organization:jira-service-management',
  'write:organization.property:jira-service-management',
  'read:customer:jira-service-management',
  'read:jira-work',
]) {
  assert.ok(manifest.includes(requiredScope), `Missing official scope ${requiredScope}`);
}
assert.ok(!/workinghours/i.test(manifest), 'Manifest must not reference internal workinghours calendar endpoints');
assert.ok(!/api_token|basic\s+auth/i.test(manifest), 'Manifest must never request user API tokens');
assert.ok(manifest.includes('https://irrigatingintelligence.com'), 'Manifest must declare Irrigating remote egress');

// 2. Webmail filter vs business email tests
assert.equal(extractBusinessDomain('jane@gmail.com'), null);
assert.equal(extractBusinessDomain('ops@outlook.com'), null);
assert.equal(extractBusinessDomain('cto@atlassian.com'), 'atlassian.com');

// 3. ABN extraction test
assert.equal(extractAbnFromText('Invoice from ABN 51 824 753 556 overdue'), '51824753556');
assert.equal(extractAbnFromText('No business number provided'), null);

// 4. Payload builder & mocked enrichRequesterContext verification
const mockFetch = async (url) => {
  if (url.includes('/api/domain-intel')) {
    return {
      ok: true,
      json: async () => ({ mxProvider: 'Google Workspace', hasSpf: true, dmarcPolicy: 'reject', disposable: false }),
    };
  }
  if (url.includes('/api/enrich')) {
    return {
      ok: true,
      json: async () => ({ title: 'Acme Software', technologies: ['Next.js', 'Stripe'] }),
    };
  }
  if (url.includes('/api/au-kyb')) {
    return {
      ok: true,
      json: async () => ({
        abnFormatted: '51 824 753 556',
        entityName: 'AUSTRALIAN TAXATION OFFICE',
        abnStatus: 'Active',
        gstRegistered: true,
        asicStatus: 'REGD',
      }),
    };
  }
  return { ok: false, json: async () => ({}) };
};

const enriched = await enrichRequesterContext({
  requesterEmail: 'ap@acme.com.au',
  textHint: 'Customer ABN 51 824 753 556',
  apiKey: 'kb_test_123',
  fetchFn: mockFetch,
});

assert.equal(enriched.ok, true);
assert.equal(enriched.domain, 'acme.com.au');
assert.equal(enriched.abn, '51824753556');
assert.equal(enriched.payload.emailSecurity.mxProvider, 'Google Workspace');
assert.equal(enriched.payload.australianKyb.gstRegistered, true);

const manualPayload = buildOrgIntelPayload({ domain: 'example.com', abn: null, domainIntel: null, enrichIntel: null, auKyb: null });
assert.equal(manualPayload.domain, 'example.com');

// 5. Hygiene check: zero em/en-dashes and zero secret prefixes across repo
const SECRET_RE = new RegExp('(?:rk|sk)_' + 'live_');
function scan(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) scan(full);
    else if (/\.(js|jsx|mjs|yml|json|md)$/i.test(e.name)) {
      const txt = fs.readFileSync(full, 'utf8');
      assert.ok(!txt.includes('\u2014') && !txt.includes('\u2013'), `Em/en-dash found in ${full}`);
      assert.ok(!SECRET_RE.test(txt), `Secret leak found in ${full}`);
    }
  }
}
scan(root);

console.log('ALL_JSM_ORG_INTEL_TESTS_PASSED');
