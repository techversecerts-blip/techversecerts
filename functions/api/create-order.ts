interface Env {
  SSLSTORE_PARTNER_CODE?: string;
  SSLSTORE_AUTH_TOKEN?: string;
}

interface CreateOrderBody {
  productCode: string;
  validityPeriod?: number;
  requestorEmail: string;
  requestorName?: string;
  domainName?: string;
  extraSanCount?: number;
  serverCount?: number;
  customOrderId?: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  if (!env.SSLSTORE_PARTNER_CODE || !env.SSLSTORE_AUTH_TOKEN) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'SSL Store API credentials are not configured in Cloudflare Pages environment.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  let body: CreateOrderBody;
  try {
    body = (await request.json()) as CreateOrderBody;
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid JSON request body.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  if (!body.productCode || !body.requestorEmail) {
    return new Response(
      JSON.stringify({ ok: false, error: 'productCode and requestorEmail are required.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const payload = {
    AuthRequest: {
      PartnerCode: env.SSLSTORE_PARTNER_CODE,
      AuthToken: env.SSLSTORE_AUTH_TOKEN,
      ReplayToken: `tvc-${Date.now()}`,
      UserAgent: 'TechVerseCerts/1.0',
    },
    CustomOrderID: body.customOrderId || `TVC-${Date.now().toString().slice(-8)}`,
    ProductCode: body.productCode,
    ExtraProductCode: '',
    OrganizationName: '',
    ValidityPeriod: body.validityPeriod ?? 12,
    ServerCount: body.serverCount ?? 1,
    RequestorName: body.requestorName || 'TechVerseCerts Customer',
    RequestorEmail: body.requestorEmail,
    ExtraSAN: body.extraSanCount ?? 0,
    PreferSendOrderEmails: true,
    AddInstallationSupport: false,
    EmailLanguageCode: 'EN',
  };

  try {
    const apiRes = await fetch('https://api.thesslstore.com/rest/order/inviteorder', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = (await apiRes.json()) as Record<string, unknown>;
    const authResp = (data.AuthResponse || {}) as { isError?: boolean; Message?: string[] };

    if (!apiRes.ok || authResp.isError) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: authResp.Message?.join('; ') || `The SSL Store API returned HTTP ${apiRes.status}`,
          details: authResp,
        }),
        { status: 502, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        ok: true,
        orderId: data.TheSSLStoreOrderID,
        tinyOrderLink: data.TinyOrderLink,
        customOrderId: data.CustomOrderID,
        orderStatus: data.OrderStatus,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to reach The SSL Store API.',
      }),
      { status: 502, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
