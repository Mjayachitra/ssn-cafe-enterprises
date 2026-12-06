import { BUSINESS } from "./constants";

const baseURL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT || "/api/enquiries";

export const isEnquiryApiConfigured = Boolean(baseURL);

export async function submitEnquiry(payload) {
  if (!isEnquiryApiConfigured) {
    throw new Error("Enquiry API is not configured.");
  }

  const response = await fetch(`${baseURL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Enquiry request failed with status ${response.status}`);
  }

  return response.json().catch(() => ({}));
}

export function buildEnquiryMailto(payload) {
  const subject = `Website Enquiry — ${payload.enquiryType}`;
  const lines = [
    `Name: ${payload.name}`,
    payload.business ? `Business / Organisation: ${payload.business}` : null,
    `Mobile Number: ${payload.mobile}`,
    payload.email ? `Email Address: ${payload.email}` : null,
    `Enquiry Type: ${payload.enquiryType}`,
    payload.location ? `Location / City: ${payload.location}` : null,
    payload.eventType ? `Event Type: ${payload.eventType}` : null,
    "Message:",
    payload.message,
  ].filter(Boolean);

  const body = lines.join("\n");

  return `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}
