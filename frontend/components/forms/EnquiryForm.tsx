"use client";

import { useState, type FormEvent } from "react";
import { submitEnquiry } from "@/data/lib/contact";
import {
  enquiryInterests,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryInput,
} from "@/data/lib/validation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/data/lib/utils";

interface EnquiryFormProps {
  defaultInterest?: string;
  defaultMessage?: string;
  className?: string;
}

type Status = "idle" | "submitting" | "success" | "error";

const fieldClass =
  "w-full rounded-lg bg-field px-4 text-[13px] text-ink placeholder:text-muted outline-none transition focus:bg-white focus:ring-2 focus:ring-navy aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-500";

export function EnquiryForm({ defaultInterest, defaultMessage = "", className }: EnquiryFormProps) {
  const initialInterest = enquiryInterests.includes(defaultInterest as (typeof enquiryInterests)[number])
    ? (defaultInterest as string)
    : "Warehouse Leasing";

  const [values, setValues] = useState<EnquiryInput>({
    name: "",
    email: "",
    phone: "",
    interest: initialInterest,
    message: defaultMessage,
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  function update<K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateEnquiry(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setStatus("error");
      setFeedback("Please correct the highlighted fields.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const result = await submitEnquiry(values);

    if (result.ok) {
      setStatus("success");
      setFeedback(result.message);
      setValues((prev) => ({ ...prev, name: "", email: "", phone: "", message: "" }));
    } else {
      setStatus("error");
      setFeedback(result.message);
    }
  }

  const isSubmitting = status === "submitting";

  return (
    <form noValidate onSubmit={handleSubmit} className={cn("flex flex-col gap-3", className)} aria-describedby="enquiry-feedback">
      <Field id="enquiry-name" label="Full name" error={errors.name}>
        <input
          id="enquiry-name"
          name="name"
          autoComplete="name"
          placeholder="Full name"
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "enquiry-name-error" : undefined}
          className={cn(fieldClass, "h-11")}
        />
      </Field>

      <Field id="enquiry-email" label="Email address" error={errors.email}>
        <input
          id="enquiry-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Email address"
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "enquiry-email-error" : undefined}
          className={cn(fieldClass, "h-11")}
        />
      </Field>

      <Field id="enquiry-phone" label="Phone number (optional)" error={errors.phone}>
        <input
          id="enquiry-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="Phone number (optional)"
          value={values.phone}
          onChange={(e) => update("phone", e.target.value)}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
          className={cn(fieldClass, "h-11")}
        />
      </Field>

      <Field id="enquiry-interest" label="What do you need help with?" error={errors.interest}>
        <select
          id="enquiry-interest"
          name="interest"
          value={values.interest}
          onChange={(e) => update("interest", e.target.value)}
          aria-invalid={Boolean(errors.interest)}
          aria-describedby={errors.interest ? "enquiry-interest-error" : undefined}
          className={cn(fieldClass, "h-11 cursor-pointer")}
        >
          {enquiryInterests.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>

      <Field id="enquiry-message" label="Tell us more" error={errors.message}>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          placeholder="Tell us more"
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "enquiry-message-error" : undefined}
          className={cn(fieldClass, "resize-y py-3")}
        />
      </Field>

      <Button type="submit" size="lg" className="mt-2 w-full" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send Enquiry"}
      </Button>

      <p
        id="enquiry-feedback"
        role="status"
        aria-live="polite"
        className={cn(
          "min-h-5 text-[13px]",
          status === "success" && "text-green",
          status === "error" && "text-red-600",
        )}
      >
        {feedback}
      </p>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-[12px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
