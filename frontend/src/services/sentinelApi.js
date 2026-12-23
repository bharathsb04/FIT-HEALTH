/**
 * SentinelOps Phase 2 Frontend API Client
 * Uses HttpOnly cookie authentication (credentials: 'include') and anti-CSRF headers.
 */

const API_BASE = '/api/sentinel';

const secureSentinelFetch = async (url, options = {}) => {
  const res = await fetch(url, {
    credentials: 'include',
    ...options,
    headers: {
      'X-Requested-With': 'XMLHttpRequest',
      ...(options.headers || {})
    }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || `Request failed with status ${res.status}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
};

export const sentinelApi = {
  // 1. Get Live Pipeline Status & Summary
  getPipelineStatus: async (tenantId = '') => {
    const q = tenantId ? `?tenantId=${encodeURIComponent(tenantId)}` : '';
    return secureSentinelFetch(`${API_BASE}/pipeline/status${q}`);
  },

  // 2. Get Cryptographic Egress Proofs
  getEgressProofs: async (tenantId = '') => {
    const q = tenantId ? `?tenantId=${encodeURIComponent(tenantId)}` : '';
    return secureSentinelFetch(`${API_BASE}/egress-proofs${q}`);
  },

  // 3. Get Stage-by-Stage Audit Events
  getAuditEvents: async (tenantId = '', stage = '') => {
    const params = new URLSearchParams();
    if (tenantId) params.set('tenantId', tenantId);
    if (stage) params.set('stage', stage);
    const qs = params.toString();
    return secureSentinelFetch(`${API_BASE}/audit-events${qs ? `?${qs}` : ''}`);
  },

  // 4. Get Collector Connection Details
  getCollectorConnection: async (collectorId = '') => {
    const q = collectorId ? `?collectorId=${encodeURIComponent(collectorId)}` : '';
    return secureSentinelFetch(`${API_BASE}/collectors/connection${q}`);
  },

  // 5. Send Collector Heartbeat
  sendHeartbeat: async (collectorId = '') => {
    return secureSentinelFetch(`${API_BASE}/collectors/heartbeat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(collectorId ? { collectorId } : {})
    });
  },

  // 6. Rotate Collector Credentials
  rotateCredentials: async (collectorId = '') => {
    return secureSentinelFetch(`${API_BASE}/collectors/rotate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(collectorId ? { collectorId } : {})
    });
  },

  // 7. Revoke Collector Access
  revokeCollector: async (collectorId = '') => {
    return secureSentinelFetch(`${API_BASE}/collectors/revoke`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(collectorId ? { collectorId } : {})
    });
  },

  // 8. Reactivate Collector Access
  reactivateCollector: async (collectorId = '') => {
    return secureSentinelFetch(`${API_BASE}/collectors/reactivate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(collectorId ? { collectorId } : {})
    });
  },

  // 9. Get Privacy Policies
  getPolicies: async (tenantId = '') => {
    const q = tenantId ? `?tenantId=${encodeURIComponent(tenantId)}` : '';
    return secureSentinelFetch(`${API_BASE}/policies${q}`);
  },

  // 10. Update Privacy Policy
  updatePolicy: async (policyId, policyData) => {
    return secureSentinelFetch(`${API_BASE}/policies/${encodeURIComponent(policyId)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(policyData)
    });
  },

  // 11. Run Simulation (Standard, Prohibited, Replay)
  runSimulation: async (scenario = 'standard', tenantId = '') => {
    return secureSentinelFetch(`${API_BASE}/simulation/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scenario, ...(tenantId ? { tenantId } : {}) })
    });
  }
};
