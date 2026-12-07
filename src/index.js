import Resolver from '@forge/resolver';
import api, { route, storage } from '@forge/api';
import { enrichRequesterContext, extractAbnFromText, extractBusinessDomain } from './domain-intel.js';

const resolver = new Resolver();
const CONFIG_KEY = 'jsm_org_intel_config_v1';

async function getConfig() {
  const saved = await storage.get(CONFIG_KEY);
  return saved && typeof saved === 'object' ? saved : { apiKey: '' };
}

async function fetchIssueContext(issueKey) {
  const res = await api.asApp().requestJira(route`/rest/api/3/issue/${issueKey}?fields=reporter,summary,description,customfield_10002`);
  if (!res.ok) return null;
  return await res.json();
}

async function writeOrganizationProperty(orgId, payload) {
  if (!orgId || !payload) return false;
  const res = await api.asApp().requestJira(route`/rest/servicedeskapi/organization/${orgId}/property/irrigating_org_intel`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.ok;
}

resolver.define('getConfig', async () => {
  const cfg = await getConfig();
  return { hasApiKey: Boolean(cfg.apiKey) };
});

resolver.define('saveApiKey', async ({ payload }) => {
  const apiKey = String(payload?.apiKey || '').trim();
  await storage.set(CONFIG_KEY, { apiKey });
  return { saved: true, hasApiKey: Boolean(apiKey) };
});

resolver.define('getRequesterIntel', async ({ context, payload }) => {
  const issueKey = context?.extension?.issue?.key || payload?.issueKey;
  if (!issueKey) {
    return { ok: false, error: 'Missing Jira issue context.' };
  }

  const issue = await fetchIssueContext(issueKey);
  const reporterEmail = issue?.fields?.reporter?.emailAddress || '';
  const summaryText = `${issue?.fields?.summary || ''} ${JSON.stringify(issue?.fields?.description || '')}`;
  const cfg = await getConfig();

  const domain = payload?.domain || extractBusinessDomain(reporterEmail);
  const abn = payload?.abn || extractAbnFromText(summaryText);

  if (!cfg.apiKey) {
    return {
      ok: true,
      needsApiKey: true,
      issueKey,
      detectedDomain: domain,
      detectedAbn: abn,
      message: 'Add an Irrigating Intelligence API key (free 100-call starter key at irrigatingintelligence.com/dashboard) to run live lookups.',
    };
  }

  const enriched = await enrichRequesterContext({
    requesterEmail: reporterEmail,
    textHint: summaryText,
    explicitDomain: domain,
    explicitAbn: abn,
    apiKey: cfg.apiKey,
  });

  const orgs = Array.isArray(issue?.fields?.customfield_10002) ? issue.fields.customfield_10002 : [];
  const firstOrgId = orgs[0]?.id ? String(orgs[0].id) : null;
  if (firstOrgId && enriched.payload) {
    await writeOrganizationProperty(firstOrgId, enriched.payload).catch(() => false);
  }

  return {
    ok: enriched.ok,
    issueKey,
    detectedDomain: domain,
    detectedAbn: abn,
    organizationId: firstOrgId,
    data: enriched.payload,
    reason: enriched.reason || null,
  };
});

export const handler = resolver.getDefinitions();

export async function onIssueCreated(event) {
  const issueKey = event?.issue?.key;
  if (!issueKey) return;
  const cfg = await getConfig();
  if (!cfg.apiKey) return;

  const issue = await fetchIssueContext(issueKey);
  const reporterEmail = issue?.fields?.reporter?.emailAddress || '';
  const summaryText = `${issue?.fields?.summary || ''} ${JSON.stringify(issue?.fields?.description || '')}`;

  const enriched = await enrichRequesterContext({
    requesterEmail: reporterEmail,
    textHint: summaryText,
    apiKey: cfg.apiKey,
  });

  const orgs = Array.isArray(issue?.fields?.customfield_10002) ? issue.fields.customfield_10002 : [];
  const firstOrgId = orgs[0]?.id ? String(orgs[0].id) : null;
  if (firstOrgId && enriched.payload) {
    await writeOrganizationProperty(firstOrgId, enriched.payload);
  }
}
