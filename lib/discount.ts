import { appsyncClient } from "@/lib/appsync";
import { SPS_EVENT_ID } from "@/lib/event";

const TICKET_PRICE = 799;

const QUERY = /* GraphQL */ `
  query SPSCodes($eventId: ID!, $nextToken: String) {
    aPSCodesByEventId(eventId: $eventId, limit: 200, nextToken: $nextToken) {
      items {
        id
        code
        limit
        used
        amount
      }
      nextToken
    }
  }
`;

type CodeRecord = {
  id: string;
  code?: string | null;
  limit?: number | null;
  used?: number | null;
  amount?: number | null;
};

type CodePage = {
  aPSCodesByEventId?: {
    items?: Array<CodeRecord | null> | null;
    nextToken?: string | null;
  } | null;
};

export function normalizeDiscountCode(code: string) {
  return code
    .trim()
    .replace(/[\u2010-\u2015\u2212]/g, "-")
    .replace(/\s*-\s*/g, "-")
    .toLowerCase();
}

type DiscountMatch = { id: string; code: string; limit: number | null; used: number; amount: number };

function dueAmount(amount: number | null | undefined): { ok: true; amount: number } | { ok: false; error: string } {
  if (amount == null) return { ok: true, amount: 0 };
  if (!Number.isInteger(amount) || amount < 0 || amount > TICKET_PRICE) {
    return { ok: false, error: "This code does not have a valid amount." };
  }
  return { ok: true, amount };
}

async function findDiscountCode(raw: string): Promise<{ ok: true; match: DiscountMatch } | { ok: false; error: string }> {
  const normalized = normalizeDiscountCode(raw);
  if (!normalized) return { ok: false, error: "Please enter a voucher code" };

  const api = appsyncClient();
  if (!api) return { ok: false, error: "Voucher codes are unavailable right now." };

  let nextToken: string | null = null;
  try {
    do {
      const result = (await api.graphql({
        query: QUERY,
        variables: { eventId: SPS_EVENT_ID, nextToken },
        authMode: "apiKey",
      })) as { data?: CodePage };
      const page = result.data?.aPSCodesByEventId;
      const match = (page?.items ?? []).find((item) => item?.code && normalizeDiscountCode(item.code) === normalized);
      if (match) {
        const used = match.used || 0;
        if (match.limit != null && used + 1 > match.limit) {
          return { ok: false, error: `This code has reached its usage limit (${used}/${match.limit} used)` };
        }
        const priced = dueAmount(match.amount);
        if (!priced.ok) return priced;
        return { ok: true, match: { id: match.id, code: match.code || raw.trim(), limit: match.limit ?? null, used, amount: priced.amount } };
      }
      nextToken = page?.nextToken || null;
    } while (nextToken);

    return { ok: false, error: "Invalid voucher code" };
  } catch (error) {
    console.error("SPS discount code lookup failed", error);
    return { ok: false, error: "Could not check that code. Try again." };
  }
}

export async function checkDiscountCode(raw: string): Promise<{ ok: true; amount: number; code: string } | { ok: false; error: string }> {
  const found = await findDiscountCode(raw);
  if (!found.ok) return found;
  return { ok: true, amount: found.match.amount, code: found.match.code };
}

const CODE_READ = /* GraphQL */ `
  query GetSPSCode($id: ID!) {
    getAPSCode(id: $id) {
      id
      used
      limit
    }
  }
`;

const CODE_UPDATE = /* GraphQL */ `
  mutation UseSPSCode($input: UpdateAPSCodeInput!) {
    updateAPSCode(input: $input) {
      id
      used
    }
  }
`;

export async function consumeDiscountCode(raw: string) {
  const found = await findDiscountCode(raw);
  if (!found.ok) return found;
  const api = appsyncClient();
  if (!api) return { ok: false as const, error: "Voucher codes are unavailable right now." };

  const latest = (await api.graphql({
    query: CODE_READ,
    variables: { id: found.match.id },
    authMode: "apiKey",
  })) as { data?: { getAPSCode?: { id: string; used?: number | null; limit?: number | null } | null } };
  const code = latest.data?.getAPSCode;
  if (!code?.id) return { ok: false as const, error: "Invalid voucher code" };
  const used = code.used || 0;
  if (code.limit != null && used + 1 > code.limit) {
    return { ok: false as const, error: `This code has reached its usage limit (${used}/${code.limit} used)` };
  }
  await api.graphql({
    query: CODE_UPDATE,
    variables: { input: { id: code.id, used: used + 1 } },
    authMode: "apiKey",
  });
  return { ok: true as const, code: found.match.code };
}
