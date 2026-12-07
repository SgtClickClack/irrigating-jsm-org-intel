import React, { useEffect, useState } from 'react';
import ForgeReconciler, {
  Badge,
  Box,
  Button,
  Heading,
  Inline,
  SectionMessage,
  Stack,
  Text,
  Textfield,
} from '@forge/react';
import { invoke } from '@forge/bridge';

function App() {
  const [loading, setLoading] = useState(true);
  const [intel, setIntel] = useState(null);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [customDomain, setCustomDomain] = useState('');
  const [customAbn, setCustomAbn] = useState('');

  async function loadIntel(overrides = {}) {
    setLoading(true);
    try {
      const res = await invoke('getRequesterIntel', overrides);
      setIntel(res);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadIntel();
  }, []);

  async function handleSaveKey() {
    if (!apiKeyInput.trim()) return;
    await invoke('saveApiKey', { apiKey: apiKeyInput.trim() });
    setApiKeyInput('');
    await loadIntel({ domain: customDomain.trim() || undefined, abn: customAbn.trim() || undefined });
  }

  return (
    <Stack space="space.200">
      <Heading as="h3">JSM Organization &amp; Requester Intel</Heading>

      {loading ? <Text>Inspecting requester domain, email security, and AU KYB records...</Text> : null}

      {intel?.needsApiKey ? (
        <SectionMessage title="Connect Irrigating Intelligence API Key" appearance="information">
          <Stack space="space.100">
            <Text>{intel.message}</Text>
            <Inline space="space.100">
              <Textfield
                placeholder="Paste kb_live_... or kb_free_..."
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
              />
              <Button appearance="primary" onClick={handleSaveKey}>
                Save Key
              </Button>
            </Inline>
          </Stack>
        </SectionMessage>
      ) : null}

      {!loading && intel?.data ? (
        <Stack space="space.150">
          {intel.data.emailSecurity ? (
            <Box>
              <Text>
                Domain: {intel.data.domain} | Mail: {intel.data.emailSecurity.mxProvider} | DMARC:{' '}
                {intel.data.emailSecurity.dmarcPolicy}
              </Text>
              <Inline space="space.100">
                <Badge appearance={intel.data.emailSecurity.hasSpf ? 'added' : 'removed'}>
                  {intel.data.emailSecurity.hasSpf ? 'SPF PASS' : 'NO SPF'}
                </Badge>
                <Badge appearance={intel.data.emailSecurity.disposable ? 'removed' : 'default'}>
                  {intel.data.emailSecurity.disposable ? 'DISPOSABLE' : 'BUSINESS DOMAIN'}
                </Badge>
              </Inline>
            </Box>
          ) : null}

          {intel.data.companyProfile ? (
            <Box>
              <Text>
                Company: {intel.data.companyProfile.title || intel.data.domain} | Tech Stack:{' '}
                {(intel.data.companyProfile.technologies || []).join(', ') || 'None detected'}
              </Text>
            </Box>
          ) : null}

          {intel.data.australianKyb ? (
            <Box>
              <Text>
                AU Entity: {intel.data.australianKyb.entityName} ({intel.data.australianKyb.abnFormatted}) | ABN:{' '}
                {intel.data.australianKyb.abnStatus} | GST:{' '}
                {intel.data.australianKyb.gstRegistered ? 'Registered' : 'Not Registered'} | ASIC:{' '}
                {intel.data.australianKyb.asicStatus || 'N/A'}
              </Text>
            </Box>
          ) : null}
        </Stack>
      ) : null}

      <Inline space="space.100">
        <Textfield
          placeholder="Override domain (e.g. xero.com)"
          value={customDomain}
          onChange={(e) => setCustomDomain(e.target.value)}
        />
        <Textfield
          placeholder="AU ABN (11 digits)"
          value={customAbn}
          onChange={(e) => setCustomAbn(e.target.value)}
        />
        <Button onClick={() => loadIntel({ domain: customDomain.trim() || undefined, abn: customAbn.trim() || undefined })}>
          Refresh Intel
        </Button>
      </Inline>
    </Stack>
  );
}

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
