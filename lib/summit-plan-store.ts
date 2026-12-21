import { appsyncClient } from "@/lib/appsync";
import { normalizePlan, type SummitPlanDraft } from "@/lib/summit-plan";

type GraphqlResult<T> = { data?: T; errors?: Array<{ message?: string }> };

type PlanRecord = {
  id: string;
  morningWorkshopSlugs?: Array<string | null> | null;
  afternoonWorkshopSlugs?: Array<string | null> | null;
  packageBringing?: string | null;
  improvement?: string | null;
  peopleAndCapabilities?: string | null;
  questionsAndNextSteps?: string | null;
};

export class SummitPlanUnavailable extends Error {
  constructor() {
    super("Summit plans are not available yet.");
    this.name = "SummitPlanUnavailable";
  }
}

function unavailable(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  return /Cannot query field|Unknown type|FieldUndefined|not found in schema/i.test(message);
}

async function graphql<T>(query: string, variables: Record<string, unknown>) {
  const api = appsyncClient();
  if (!api) throw new SummitPlanUnavailable();
  try {
    const result = (await api.graphql({ query, variables, authMode: "apiKey" })) as GraphqlResult<T>;
    if (result.errors?.length) throw new Error(result.errors[0]?.message || "Summit plan request failed.");
    if (!result.data) throw new Error("Summit plan request failed.");
    return result.data;
  } catch (error) {
    if (error instanceof SummitPlanUnavailable || unavailable(error)) throw new SummitPlanUnavailable();
    throw error;
  }
}

function toDraft(record: PlanRecord): SummitPlanDraft {
  return normalizePlan({
    morning: record.morningWorkshopSlugs,
    afternoon: record.afternoonWorkshopSlugs,
    packageBringing: record.packageBringing,
    improvement: record.improvement,
    peopleAndCapabilities: record.peopleAndCapabilities,
    questionsAndNextSteps: record.questionsAndNextSteps,
  });
}

const FIELDS = `
  id
  morningWorkshopSlugs
  afternoonWorkshopSlugs
  packageBringing
  improvement
  peopleAndCapabilities
  questionsAndNextSteps
`;

export async function getSummitPlan(registrantId: string): Promise<SummitPlanDraft | null> {
  const data = await graphql<{ spsSummitPlansByRegistrantId?: { items?: Array<PlanRecord | null> | null } | null }>(
    `query Plan($registrantId: ID!) {
      spsSummitPlansByRegistrantId(registrantId: $registrantId, limit: 5) { items { ${FIELDS} } }
    }`,
    { registrantId },
  );
  const record = (data.spsSummitPlansByRegistrantId?.items ?? []).find((item): item is PlanRecord => Boolean(item?.id));
  return record ? toDraft(record) : null;
}

export async function saveSummitPlan(registrantId: string, input: SummitPlanDraft) {
  const plan = normalizePlan(input);
  const payload = {
    registrantId,
    morningWorkshopSlugs: plan.morning,
    afternoonWorkshopSlugs: plan.afternoon,
    packageBringing: plan.packageBringing,
    improvement: plan.improvement,
    peopleAndCapabilities: plan.peopleAndCapabilities,
    questionsAndNextSteps: plan.questionsAndNextSteps,
  };
  const existing = await graphql<{ spsSummitPlansByRegistrantId?: { items?: Array<PlanRecord | null> | null } | null }>(
    `query Existing($registrantId: ID!) {
      spsSummitPlansByRegistrantId(registrantId: $registrantId, limit: 5) { items { id } }
    }`,
    { registrantId },
  );
  const current = (existing.spsSummitPlansByRegistrantId?.items ?? []).find((item): item is PlanRecord => Boolean(item?.id));
  let record: PlanRecord | null = null;
  if (current) {
    const saved = await graphql<{ updateSpsSummitPlan?: PlanRecord | null }>(
      `mutation Update($input: UpdateSpsSummitPlanInput!) { updateSpsSummitPlan(input: $input) { ${FIELDS} } }`,
      { input: { id: current.id, ...payload } },
    );
    record = saved.updateSpsSummitPlan ?? null;
  } else {
    const saved = await graphql<{ createSpsSummitPlan?: PlanRecord | null }>(
      `mutation Create($input: CreateSpsSummitPlanInput!) { createSpsSummitPlan(input: $input) { ${FIELDS} } }`,
      { input: payload },
    );
    record = saved.createSpsSummitPlan ?? null;
  }
  if (!record?.id) throw new Error("Could not save the summit plan.");
  try {
    await graphql(
      `mutation Link($input: UpdateApsRegistrantInput!) { updateApsRegistrant(input: $input) { id } }`,
      { input: { id: registrantId, summitPlanId: record.id } },
    );
  } catch (error) {
    console.error("SPS summit plan link failed", error);
  }
  return toDraft(record);
}
