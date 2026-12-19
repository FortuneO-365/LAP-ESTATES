export interface EnquiryInput {
    name: string;
    email: string;
    phone: string;
    interest: string;
    message: string;
  }
  
  export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;
  
  export const enquiryInterests = [
    "Warehouse Leasing",
    "Property Valuation",
    "Sales of Properties",
    "Other",
  ] as const;
  
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE_PATTERN = /^\+?[0-9\s()-]{7,20}$/;
  
  export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
    const errors: EnquiryErrors = {};
  
    if (input.name.trim().length < 2) {
      errors.name = "Please enter your full name.";
    }
    if (!EMAIL_PATTERN.test(input.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (input.phone.trim() && !PHONE_PATTERN.test(input.phone.trim())) {
      errors.phone = "Please enter a valid phone number, or leave it blank.";
    }
    if (!enquiryInterests.includes(input.interest as (typeof enquiryInterests)[number])) {
      errors.interest = "Please choose what you need help with.";
    }
    if (input.message.trim().length < 10) {
      errors.message = "Tell us a little more (at least 10 characters).";
    }
  
    return errors;
  }
  