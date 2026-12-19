import { ENQUIRY_FIELDS, parseEnquiryPayload } from "@/lib/enquiry";
import { handleFormPost } from "@/lib/form-route";
import { productByName } from "@/lib/catalogue";

export async function POST(request: Request) {
  return handleFormPost(request, {
    form: "enquiry",
    parse: (body) => parseEnquiryPayload(body, (name) => productByName(name) !== undefined),
    email: (data) => {
      const kind = data.intent === "interest" ? "Registered interest" : "Automation enquiry";
      return {
        subject: `${kind}: ${data.automation}, ${data.businessName} (${data.name})`,
        replyTo: data.email,
        rows: ENQUIRY_FIELDS.filter((f) => data[f.name]).map((f) => ({ label: f.label, value: data[f.name] })),
      };
    },
  });
}
