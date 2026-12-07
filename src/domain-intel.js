const FREE_WEBMAIL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'msn.com',
  'yahoo.com',
  'yahoo.com.au',
  'icloud.com',
  'me.com',
  'proton.me',
  'protonmail.com',
  'aol.com',
  'bigpond.com',
  'bigpond.net.au',
  'optusnet.com.au',
]);

export function extractBusinessDomain(emailAddress) {
  const raw = String(emailAddress || '').trim().toLowerCase();
  const atIdx = raw.lastIndexOf('@');
  if (atIdx < 1 || atIdx === raw.length - 1) return null;
  const domain = raw.slice(atIdx + 1).replace(/[^a-z0-9.-]/g, '');
  if (!domain || !domain.includes('.')) return null;
  if (FREE_WEBMAIL_DOMAINS.has(domain)) return null;
  return domain;
}

export function extractAbnFromText(text) {
  const raw = String(text || '');
  const match = raw.match(/\b(\d{2}\s?\d{3}\s?\d{3}\s?\d{3})\b/);
  if (!match) return null;
  const digits = match[1].replace(/\D/g, '');
  return digits.length === 11 ? digits : null;
}

export function buildOrgIntelPayload({ domain, abn, domainIntel, enrichIntel, auKyb }) {
  return {
    domain: domain || null,
    abn: abn || null,
    checkedAt: new Date().toISOString(),
    emailSecurity: domainIntel
      ? {
          mxProvider: domainIntel.mxProvider || domainIntel.emailProvider || 'Unknown',
          hasSpf: Boolean(domainIntel.hasSpf ?? domainIntel.spfValid),
          dmarcPolicy: domainIntel.dmarcPolicy || 'none',
          disposable: Boolean(domainIntel.disposable),
          domainAgeDays: domainIntel.domainAgeDays ?? null,
        }
      : null,
    companyProfile: enrichIntel
      ? {
          title: enrichIntel.title || enrichIntel.companyName || domain || null,
          technologies: Array.isArray(enrichIntel.technologies) ? enrichIntel.technologies.slice(0, 12) : [],
          publicEmails: Array.isArray(enrichIntel.emails) ? enrichIntel.emails.slice(0, 5) : [],
        }
      : null,
    australianKyb: auKyb
      ? {
          abnFormatted: auKyb.abnFormatted || abn || null,
          entityName: auKyb.entityName || null,
          abnStatus: auKyb.abnStatus || null,
          gstRegistered: Boolean(auKyb.gstRegistered),
          asicStatus: auKyb.asicStatus || null,
        }
      : null,
  };
}

async function fetchJsonSafe(url, apiKey, fetchFn = fetch) {
  try {
    const headers = { Accept: 'application/json' };
    if (apiKey) headers['X-API-Key'] = apiKey;
    const res = await fetchFn(url, { method: 'GET', headers });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function enrichRequesterContext({
  requesterEmail,
  textHint,
  explicitDomain,
  explicitAbn,
  apiKey,
  baseUrl = 'https://irrigatingintelligence.com',
  fetchFn = fetch,
}) {
  const domain = explicitDomain || extractBusinessDomain(requesterEmail);
  const abn = explicitAbn || extractAbnFromText(textHint);

  if (!domain && !abn) {
    return {
      ok: false,
      reason: 'Requester uses consumer webmail or no business domain/ABN was detected.',
      payload: null,
    };
  }

  const [domainIntel, enrichIntel, auKyb] = await Promise.all([
    domain ? fetchJsonSafe(`${baseUrl}/api/domain-intel?domain=${encodeURIComponent(domain)}`, apiKey, fetchFn) : null,
    domain ? fetchJsonSafe(`${baseUrl}/api/enrich?url=${encodeURIComponent(`https://${domain}`)}`, apiKey, fetchFn) : null,
    abn ? fetchJsonSafe(`${baseUrl}/api/au-kyb?abn=${encodeURIComponent(abn)}`, apiKey, fetchFn) : null,
  ]);

  return {
    ok: true,
    domain,
    abn,
    payload: buildOrgIntelPayload({ domain, abn, domainIntel, enrichIntel, auKyb }),
  };
}
