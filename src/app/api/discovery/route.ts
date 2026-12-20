import { DISCOVERY_FIELDS, parseDiscoveryPayload } from "@/lib/discovery";
import { handleFormPost } from "@/lib/form-route";
import { productByName } from "@/lib/catalogue";

export async function POST(request: Request) {
  return handleFormPost(request, {
    form: "discovery",
    parse: (body) => parseDiscoveryPayload(body, (name) => productByName(name) !== undefined),
    email: (data) => ({
      subject: `Workflow discovery: ${data.businessName} (${data.name})`,
      replyTo: data.email,
      rows: DISCOVERY_FIELDS.filter((f) => data[f.name]).map((f) => ({ label: f.label, value: data[f.name] })),
    }),
  });
}
