"use client";

import { useState, type FormEvent } from "react";
import { Field, inputClasses } from "./ui/form-fields";
import { FormFooter, FormSuccess, FormSuccessBody, FormSuccessTitle, formCardClasses } from "./forms/FormParts";
import { useFormSubmit } from "./forms/useFormSubmit";
import { FREQUENCY_OPTIONS, TEAM_SIZE_OPTIONS, DISCOVERY_FIELDS, type DiscoveryFieldName } from "@/lib/discovery";
import { cn } from "@/lib/utils";

const MAX_LENGTH = Object.fromEntries(DISCOVERY_FIELDS.map((f) => [f.name, f.maxLength])) as Record<
  DiscoveryFieldName,
  number
>;

function Select({
  id,
  options,
  placeholder,
  value,
  onChange,
  required,
  aria,
}: {
  id: string;
  options: string[];
  placeholder: string;
  value?: string;
  onChange?: (v: string) => void;
  required?: boolean;
  aria?: { "aria-invalid"?: true; "aria-describedby"?: string };
}) {
  return (
    <select
      id={id}
      name={id}
      required={required}
      {...aria}
      {...(value !== undefined
        ? { value, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => onChange?.(e.target.value) }
        : { defaultValue: "" })}
      className={cn(inputClasses, "select-chevron appearance-none pr-10")}
    >
      <option value="" disabled={required}>
        {placeholder}
      </option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

export function DiscoveryForm({ interestOptions }: { interestOptions: string[] }) {
  const [interest, setInterest] = useState("");
  const { status, submitting, error, submit, turnstileToken, setTurnstileToken, turnstileRef, fieldProps, fieldError } =
    useFormSubmit("/api/discovery");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (await submit({ ...data, interest })) {
      form.reset();
      setInterest("");
    }
  }

  if (status === "success") {
    return (
      <FormSuccess id="discovery-form" className="min-h-96">
        <FormSuccessTitle>Thanks. We&rsquo;ve got your workflow.</FormSuccessTitle>
        <FormSuccessBody>
          We&rsquo;ll read through how it works today and reply personally with where automation could fit, within 1
          business day.
        </FormSuccessBody>
      </FormSuccess>
    );
  }

  return (
    <form
      id="discovery-form"
      onSubmit={handleSubmit}
      aria-describedby="discovery-form-note"
      className={formCardClasses}
    >
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="eyebrow mb-5 text-ink-3">About you</legend>
        <Field id="name" error={fieldError("name")} label="Name">
          <input
            id="name"
            name="name"
            {...fieldProps("name")}
            type="text"
            required
            autoComplete="name"
            maxLength={MAX_LENGTH.name}
            className={inputClasses}
          />
        </Field>
        <Field id="businessName" error={fieldError("businessName")} label="Business name">
          <input
            id="businessName"
            name="businessName"
            {...fieldProps("businessName")}
            type="text"
            required
            autoComplete="organization"
            maxLength={MAX_LENGTH.businessName}
            className={inputClasses}
          />
        </Field>
        <Field id="email" error={fieldError("email")} label="Work email" className="sm:col-span-2">
          <input
            id="email"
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
        <Field
          id="businessDescription"
          error={fieldError("businessDescription")}
          label="What does your business do?"
          className="sm:col-span-2"
        >
          <input
            id="businessDescription"
            name="businessDescription"
            {...fieldProps("businessDescription")}
            type="text"
            required
            maxLength={MAX_LENGTH.businessDescription}
            placeholder="e.g. Physiotherapy clinic with three practitioners"
            className={inputClasses}
          />
        </Field>
      </fieldset>

      <div aria-hidden="true" className="my-8 border-t border-line" />
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="eyebrow mb-5 text-ink-3">About the work</legend>
        <Field
          id="process"
          error={fieldError("process")}
          label="What process would you like to automate?"
          className="sm:col-span-2"
        >
          <textarea
            id="process"
            name="process"
            {...fieldProps("process")}
            required
            rows={3}
            maxLength={MAX_LENGTH.process}
            placeholder="e.g. Turning booking emails into calendar entries and confirmations"
            className={cn(inputClasses, "resize-y")}
          />
        </Field>
        <Field
          id="currentProcess"
          error={fieldError("currentProcess")}
          label="How is it handled today?"
          hint="Walk us through the steps, and the tools involved."
          className="sm:col-span-2"
        >
          <textarea
            id="currentProcess"
            name="currentProcess"
            required
            rows={4}
            {...fieldProps("currentProcess", "currentProcess-hint")}
            maxLength={MAX_LENGTH.currentProcess}
            placeholder="e.g. Someone reads each email, checks the Google Calendar, copies details into a spreadsheet, then replies…"
            className={cn(inputClasses, "resize-y")}
          />
        </Field>
        <Field id="frequency" error={fieldError("frequency")} label="How often does it happen?">
          <Select
            id="frequency"
            options={FREQUENCY_OPTIONS}
            placeholder="Select frequency"
            required
            aria={fieldProps("frequency")}
          />
        </Field>
        <Field id="teamSize" error={fieldError("teamSize")} label="People involved (approx.)">
          <Select
            id="teamSize"
            options={TEAM_SIZE_OPTIONS}
            placeholder="Select team size"
            required
            aria={fieldProps("teamSize")}
          />
        </Field>
        <Field id="interest" error={fieldError("interest")} label="Interested in" optional className="sm:col-span-2">
          <Select
            id="interest"
            options={interestOptions}
            placeholder="Not sure yet. Recommend something."
            value={interest}
            onChange={setInterest}
            aria={fieldProps("interest")}
          />
        </Field>
        <Field
          id="additional"
          error={fieldError("additional")}
          label="Anything else we should know?"
          optional
          className="sm:col-span-2"
        >
          <textarea
            id="additional"
            name="additional"
            {...fieldProps("additional")}
            rows={3}
            maxLength={MAX_LENGTH.additional}
            className={cn(inputClasses, "resize-y")}
          />
        </Field>
      </fieldset>

      <FormFooter
        noteId="discovery-form-note"
        submitLabel="Show Me What Could Be Automated"
        submitting={submitting}
        error={error}
        turnstileRef={turnstileRef}
        turnstileToken={turnstileToken}
        onToken={setTurnstileToken}
      />
    </form>
  );
}
