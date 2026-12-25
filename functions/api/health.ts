interface Env {
  SSLSTORE_PARTNER_CODE?: string;
  SSLSTORE_AUTH_TOKEN?: string;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { env } = context;
  const hasPartnerCode = Boolean(env.SSLSTORE_PARTNER_CODE);
  const hasAuthToken = Boolean(env.SSLSTORE_AUTH_TOKEN);

  let sslStoreReachable = false;
  let sslStoreStatus = 'untested';

  try {
    const res = await fetch('https://api.thesslstore.com/rest/health/status', {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    sslStoreReachable = res.ok;
    sslStoreStatus = `HTTP ${res.status}`;
  } catch (err) {
    sslStoreStatus = err instanceof Error ? err.message : 'network_error';
  }

  return new Response(
    JSON.stringify({
      ok: hasPartnerCode && hasAuthToken && sslStoreReachable,
      service: 'TechVerseCerts SSL Provisioning API',
      company: 'TechVerse LLC',
      configured: {
        partnerCode: hasPartnerCode,
        authToken: hasAuthToken,
      },
      sslStoreApi: {
        reachable: sslStoreReachable,
        status: sslStoreStatus,
      },
      timestamp: new Date().toISOString(),
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    }
  );
};
