import { ENQUIRY_SERVICES, ENQUIRY_TYPES, EVENT_TYPES } from "./constants.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ENQUIRY_LIMITS = {
  name: 120,
  business: 150,
  mobile: 24,
  email: 254,
  location: 120,
  message: 2000,
};

export function isValidIndianPhone(value) {
  const compact = value.trim().replace(/[\s()-]/g, "");
  return /^(?:\+91|91|0)?[6-9]\d{9}$/.test(compact);
}

export function validateEnquiry(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = "Please enter your full name.";
  if (!values.mobile.trim()) {
    errors.mobile = "Please enter your mobile number.";
  } else if (!isValidIndianPhone(values.mobile)) {
    errors.mobile = "Enter a valid 10-digit Indian mobile number, with or without +91.";
  }
  if (values.email.trim() && !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!ENQUIRY_TYPES.includes(values.enquiryType)) {
    errors.enquiryType = "Please choose a service.";
  }
  if (values.enquiryType === ENQUIRY_SERVICES.events && values.eventType && !EVENT_TYPES.includes(values.eventType)) {
    errors.eventType = "Please choose an event type from the list.";
  }
  if (!values.message.trim()) errors.message = "Please tell us about your requirements.";

  for (const [field, limit] of Object.entries(ENQUIRY_LIMITS)) {
    if (values[field]?.trim().length > limit) errors[field] = `Use ${limit} characters or fewer.`;
  }

  return errors;
}

