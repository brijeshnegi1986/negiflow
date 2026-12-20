"use client";

import { useState, type FormEvent } from "react";
import { Field, inputClasses } from "./ui/form-fields";
import { FormFooter, FormSuccess, FormSuccessBody, FormSuccessTitle, formCardClasses } from "./forms/FormParts";
import { useFormSubmit } from "./forms/useFormSubmit";
import { ENQUIRY_FIELDS, type EnquiryFieldName, type EnquiryIntent } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

const MAX_LENGTH = Object.fromEntries(ENQUIRY_FIELDS.map((f) => [f.name, f.maxLength])) as Record<
  EnquiryFieldName,
  number
>;

/** Control ids are prefixed so the form can sit on a page with other forms. */
function fieldId(name: string) {
  return name === "businessName" ? "enquiry-business" : `enquiry-${name}`;
}

const COPY: Record<EnquiryIntent, { requirements: string; placeholder: string; submit: string }> = {
  enquiry: {
    requirements: "What would you like it to do?",
    placeholder: "e.g. How the work happens today, the tools you use, and what you'd like to change",
    submit: "Send enquiry",
  },
  interest: {
    requirements: "Anything you'd like it to do?",
    placeholder: "Tell us what you'd use it for, if you like",
    submit: "Register interest",
  },
};

/** Enquire about a custom build, or register interest in a product in
 * development. The automation arrives pre-selected from the product page. */
export function EnquiryForm({
  intent,
  automation,
  options,
}: {
  intent: EnquiryIntent;
  automation: string;
  options: string[];
}) {
  const [selected, setSelected] = useState(automation);
  const { status, submitting, error, submit, turnstileToken, setTurnstileToken, turnstileRef, fieldProps, fieldError } =
    useFormSubmit("/api/enquiry", fieldId);
  const copy = COPY[intent];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    await submit({ ...data, intent });
  }

  if (status === "success") {
    return (
      <FormSuccess id="enquiry-form" className="min-h-80">
        {intent === "interest" ? (
          <>
            <FormSuccessTitle>Thanks. You&rsquo;re on the list for {selected}.</FormSuccessTitle>
            <FormSuccessBody>
              We&rsquo;ll email you when it&rsquo;s ready to try, and won&rsquo;t use your details for anything else.
            </FormSuccessBody>
          </>
        ) : (
          <>
            <FormSuccessTitle>Thanks. We&rsquo;ve got your enquiry about {selected}.</FormSuccessTitle>
            <FormSuccessBody>We&rsquo;ll read it and reply personally within 1 business day.</FormSuccessBody>
          </>
        )}
      </FormSuccess>
    );
  }

  return (
    <form id="enquiry-form" onSubmit={handleSubmit} aria-describedby="enquiry-form-note" className={formCardClasses}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="enquiry-name" error={fieldError("name")} label="Name">
          <input
            id="enquiry-name"
            name="name"
            {...fieldProps("name")}
            type="text"
            required
            autoComplete="name"
            maxLength={MAX_LENGTH.name}
            className={inputClasses}
          />
        </Field>
        <Field id="enquiry-business" error={fieldError("businessName")} label="Business name">
          <input
            id="enquiry-business"
            name="businessName"
            {...fieldProps("businessName")}
            type="text"
            required
            autoComplete="organization"
            maxLength={MAX_LENGTH.businessName}
            className={inputClasses}
          />
        </Field>
        <Field id="enquiry-email" error={fieldError("email")} label="Email">
          <input
            id="enquiry-email"
            name="email"
            {...fieldProps("email")}
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            maxLength={MAX_LENGTH.email}
            placeholder="you@company.com"
            className={inputClasses}
          />
        </Field>
        <Field id="enquiry-website" error={fieldError("website")} label="Website" optional>
          <input
            id="enquiry-website"
            name="website"
            {...fieldProps("website")}
            type="text"
            autoComplete="url"
            inputMode="url"
            maxLength={MAX_LENGTH.website}
            placeholder="yourbusiness.com"
            className={inputClasses}
          />
        </Field>
        <Field id="enquiry-automation" error={fieldError("automation")} label="Automation" className="sm:col-span-2">
          <select
            id="enquiry-automation"
            name="automation"
            {...fieldProps("automation")}
            required
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className={cn(inputClasses, "select-chevron appearance-none pr-10")}
          >
            {options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id="enquiry-requirements"
          error={fieldError("requirements")}
          label={copy.requirements}
          optional={intent === "interest"}
          className="sm:col-span-2"
        >
          <textarea
            id="enquiry-requirements"
            name="requirements"
            {...fieldProps("requirements")}
            required={intent === "enquiry"}
            rows={4}
            maxLength={MAX_LENGTH.requirements}
            placeholder={copy.placeholder}
            className={cn(inputClasses, "resize-y")}
          />
        </Field>
      </div>

      <FormFooter
        noteId="enquiry-form-note"
        submitLabel={copy.submit}
        submitting={submitting}
        error={error}
        turnstileRef={turnstileRef}
        turnstileToken={turnstileToken}
        onToken={setTurnstileToken}
      />
    </form>
  );
}
