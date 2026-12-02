import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import { appsyncClient } from "@/lib/appsync";

export const FLYER_URL = "https://packschool.s3.us-east-1.amazonaws.com/SPS-Flyer-V3.pdf";

const CONTACT_EMAIL = "info@packagingschool.com";
const BCC_EMAILS = ["lars@packagingschool.com", "bianca@packagingschool.com"];

const CREATE_INTEREST = /* GraphQL */ `
  mutation CreateSpsInterest($input: CreateSpsInterestInput!) {
    createSpsInterest(input: $input) {
      id
      name
      email
      company
      interest
      createdAt
    }
  }
`;

export type SpsInterestInput = {
  name: string;
  email: string;
  company: string;
  interest: "attend" | "sponsor" | "speak";
};

type GraphqlResult<T> = { data?: T; errors?: Array<{ message?: string }> };

export async function createSpsInterest(input: SpsInterestInput) {
  const api = appsyncClient();
  if (!api) throw new Error("The form is unavailable right now.");
  const result = (await api.graphql({
    query: CREATE_INTEREST,
    variables: {
      input: {
        name: input.name,
        email: input.email,
        company: input.company || null,
        interest: input.interest,
      },
    },
    authMode: "apiKey",
  })) as GraphqlResult<{ createSpsInterest?: { id?: string } }>;
  if (result.errors?.length) throw new Error(result.errors[0]?.message || "Could not save your request.");
  return result.data?.createSpsInterest;
}

export async function sendSpsInterestEmail(input: SpsInterestInput) {
  const accessKeyId = process.env.AWSACCESSKEYID;
  const secretAccessKey = process.env.AWSSECRETACCESSKEY;
  const client = new SESClient({
    region: process.env.NEXT_PUBLIC_AWS_APPSYNC_REGION || "us-east-1",
    credentials: accessKeyId && secretAccessKey ? { accessKeyId, secretAccessKey } : undefined,
  });
  await client.send(
    new SendEmailCommand({
      Source: CONTACT_EMAIL,
      ReplyToAddresses: [input.email],
      Destination: {
        ToAddresses: [CONTACT_EMAIL],
        BccAddresses: BCC_EMAILS,
      },
      Message: {
        Subject: { Charset: "UTF-8", Data: `SPS interest: ${input.name}` },
        Body: {
          Text: {
            Charset: "UTF-8",
            Data: [
              "New Southeastern Packaging Summit interest.",
              "",
              `Name: ${input.name}`,
              `Email: ${input.email}`,
              `Company: ${input.company || "—"}`,
              `Interest: ${input.interest}`,
            ].join("\n"),
          },
        },
      },
    }),
  );
}
