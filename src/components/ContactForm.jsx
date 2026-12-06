import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Loader2, Mail } from "lucide-react";
import { ENQUIRY_EVENT } from "../context/EnquiryContext";
import { ENQUIRY_SERVICES, ENQUIRY_TYPES, EVENT_TYPES } from "../utils/constants";
import { buildEnquiryMailto, isEnquiryApiConfigured, submitEnquiry } from "../utils/api";
import { ENQUIRY_LIMITS, validateEnquiry } from "../utils/validation";

const EMPTY_FORM = {
  name: "",
  business: "",
  mobile: "",
  email: "",
  enquiryType: "",
  location: "",
  eventType: "",
  message: "",
};

const CONTACT_FIELDS = [
  { name: "name", label: "Full Name", placeholder: "Enter your full name", autoComplete: "name", required: true },
  { name: "business", label: "Company / Organisation", placeholder: "Enter company or organisation", autoComplete: "organization" },
  { name: "mobile", label: "Mobile Number", placeholder: "Enter your mobile number", type: "tel", autoComplete: "tel", required: true },
  { name: "email", label: "Email Address", placeholder: "Enter your email address", type: "email", autoComplete: "email" },
];

const LOCATION_FIELD = {
  name: "location", label: "Location / City", placeholder: "Enter your location or city", autoComplete: "address-level2",
};

const STATUS_STYLES = {
  success: "border-[#697e42]/50 bg-[#edf3e3] text-[#293b19]",
  error: "border-burgundy/45 bg-burgundy/5 text-burgundy",
  unavailable: "border-antique/45 bg-champagne text-maroon",
};

function Field({ name, label, required, error, children, className = "" }) {
  return (
    <div data-contact-field className={`min-w-0 ${className}`}>
      <label htmlFor={`enquiry-${name}`} className="mb-1 block font-semibold leading-tight">
        {label} {required && <span aria-hidden="true" className="text-burgundy">*</span>}
      </label>
      {children}
      {error && <p id={`enquiry-${name}-error`} className="mt-1 text-sm leading-tight text-burgundy">{error}</p>}
    </div>
  );
}

function TextField({ field, inputProps, error }) {
  const { name, label, placeholder, autoComplete, type = "text", required } = field;
  return (
    <Field name={name} label={label} required={required} error={error}>
      <input {...inputProps} type={type} autoComplete={autoComplete} placeholder={placeholder}
        maxLength={ENQUIRY_LIMITS[name]} required={required} />
    </Field>
  );
}

function EnquirySelect({ inputProps, options, placeholder, required, selectRef }) {
  return (
    <div className="relative">
      <select {...inputProps} ref={selectRef} required={required} className={`${inputProps.className} appearance-none pr-9`}>
        <option value="">{placeholder}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#845322]" />
    </div>
  );
}

export default function ContactForm() {
  const reduceMotion = useReducedMotion();
  const serviceInput = useRef(null);
  const submittingRef = useRef(false);
  const pendingSelection = useRef(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    function handleEnquiryRequest({ detail }) {
      if (!detail || !ENQUIRY_TYPES.includes(detail.type)) return;
      const selection = {
        enquiryType: detail.type,
        eventType: detail.type === ENQUIRY_SERVICES.events && EVENT_TYPES.includes(detail.eventType)
          ? detail.eventType
          : "",
      };

      if (submittingRef.current) {
        pendingSelection.current = selection;
        return;
      }
      setForm((values) => ({ ...values, ...selection }));
      setErrors((previous) => ({ ...previous, enquiryType: undefined, eventType: undefined }));
      setResult(null);
      serviceInput.current?.focus({ preventScroll: true });
    }

    window.addEventListener(ENQUIRY_EVENT, handleEnquiryRequest);
    return () => window.removeEventListener(ENQUIRY_EVENT, handleEnquiryRequest);
  }, []);

  function handleChange({ target: { name, value } }) {
    const clearEvent = name === "enquiryType" && value !== ENQUIRY_SERVICES.events;
    setForm((previous) => ({
      ...previous, [name]: value, ...(clearEvent ? { eventType: "" } : {}),
    }));
    setErrors((previous) => ({
      ...previous, [name]: undefined, ...(clearEvent ? { eventType: undefined } : {}),
    }));
    setResult(null);
  }

  function fieldProps(name) {
    return {
      id: `enquiry-${name}`,
      name,
      value: form[name],
      onChange: handleChange,
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `enquiry-${name}-error` : undefined,
      className: `field-base min-h-11 border-[#c5aea0] bg-white py-2.5! text-base! text-[#333]
        placeholder:text-[#6f615b] ${errors[name] ? "field-error border-burgundy!" : ""}`,
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submittingRef.current) return;

    const nextErrors = validateEnquiry(form);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      setErrors(nextErrors);
      setResult({ type: "error", text: "Please review the highlighted fields and try again." });
      event.currentTarget.elements.namedItem(firstError)?.focus();
      return;
    }

    setErrors({});
    const payload = {
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      email: form.email.trim(),
      business: form.business.trim(),
      enquiryType: form.enquiryType,
      message: form.message.trim(),
      source: "website",
      ...(form.location.trim() ? { location: form.location.trim() } : {}),
      ...(form.enquiryType === ENQUIRY_SERVICES.events && form.eventType ? { eventType: form.eventType } : {}),
    };
    const emailDraft = buildEnquiryMailto(payload);

    if (!isEnquiryApiConfigured) {
      setResult({
        type: "unavailable",
        text: "Online submission is unavailable. Open the email draft to review and send your enquiry.",
        emailDraft,
      });
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    setResult(null);
    try {
      await submitEnquiry(payload);
      setForm(EMPTY_FORM);
      setResult({
        type: "success",
        text: "Thank you for your enquiry. Our team will contact you to discuss your requirements.",
      });
    } catch {
      setResult({
        type: "error",
        text: "Unable to submit your enquiry. Please try again or contact us directly.",
        emailDraft,
      });
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
      const selection = pendingSelection.current;
      if (selection) {
        pendingSelection.current = null;
        setForm((values) => ({ ...values, ...selection }));
      }
    }
  }

  return (
    <form data-contact-form onSubmit={handleSubmit} noValidate aria-labelledby="contact-form-title"
      className="min-w-0 rounded-[clamp(1.35rem,3vw,3rem)] border-2 border-[#e6b866] bg-[#faf4eb]
        p-[clamp(1rem,1.85vw,2rem)] text-maroon shadow-[0_16px_24px_-15px_#1d020c99]">
      <div data-contact-form-heading className="mb-section-gap flex items-start gap-3 sm:gap-4">
        <span aria-hidden="true" className="grid size-[clamp(2.5rem,4.6vw,4.7rem)] shrink-0 place-items-center rounded-full
          border border-[#e1ad5a] bg-linear-to-br from-[#fff3d2] to-[#f7cb79]">
          <Mail strokeWidth={1.6} className="size-[58%]" />
        </span>
        <div>
          <h3 id="contact-form-title" className="text-feature-title leading-[.96] font-bold tracking-[-.023em]">
            Send Us an Enquiry
          </h3>
          <p className="mt-1.5 text-[clamp(1rem,1.35vw,1.4rem)] leading-tight text-[#333]">Share your requirements with us.</p>
        </div>
      </div>

      <fieldset disabled={submitting} className="grid min-w-0 grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 xl:gap-x-6">
        <legend className="sr-only">Enquiry details. Fields marked with an asterisk are required.</legend>
        {CONTACT_FIELDS.map((field) => (
          <TextField key={field.name} field={field} inputProps={fieldProps(field.name)} error={errors[field.name]} />
        ))}

        <Field name="enquiryType" label="Select Service" required error={errors.enquiryType}>
          <EnquirySelect inputProps={fieldProps("enquiryType")} options={ENQUIRY_TYPES}
            placeholder="Choose your service" required selectRef={serviceInput} />
        </Field>
        <TextField field={LOCATION_FIELD} inputProps={fieldProps("location")} error={errors.location} />

        <AnimatePresence initial={false}>
          {form.enquiryType === ENQUIRY_SERVICES.events && (
            <motion.div key="event-type" className="overflow-hidden sm:col-span-2"
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.24 }}>
              <Field name="eventType" label="Event Type" error={errors.eventType}>
                <EnquirySelect inputProps={fieldProps("eventType")} options={EVENT_TYPES} placeholder="Choose an event type (optional)" />
              </Field>
            </motion.div>
          )}
        </AnimatePresence>

        <Field name="message" label="Your Requirements" required error={errors.message} className="sm:col-span-2">
          <textarea {...fieldProps("message")} rows={3} required maxLength={ENQUIRY_LIMITS.message}
            placeholder="Tell us about your requirements..." />
        </Field>
      </fieldset>

      <div aria-live="polite" aria-atomic="true">
        {result && (
          <div className={`mt-4 rounded-xl border p-3 text-sm leading-snug ${STATUS_STYLES[result.type]}`}>
            <p>{result.text}</p>
            {result.emailDraft && (
              <a href={result.emailDraft} className="mt-2 inline-flex items-center gap-1 font-semibold underline underline-offset-4">
                Open email draft <ArrowRight aria-hidden="true" size={15} />
              </a>
            )}
          </div>
        )}
      </div>

      <div className="mt-[clamp(1rem,1.8vw,1.8rem)] flex justify-center">
        <button type="submit" disabled={submitting} aria-busy={submitting}
          className="group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-full
            border-2 border-[#e9b85e] bg-linear-to-r from-[#4a071d] via-burgundy to-[#4a071d] px-[clamp(1.2rem,4vw,4.6rem)]
            py-2 font-display text-[clamp(1.4rem,2.05vw,2.05rem)] leading-tight font-bold text-ivory
            shadow-[0_5px_9px_-6px_#6723189c] hover:border-[#c9903b] focus-visible:outline-offset-3
            disabled:cursor-wait disabled:opacity-65 motion-safe:transition-colors sm:w-auto">
          {submitting ? (
            <>Submitting… <Loader2 aria-hidden="true" className="size-5 motion-safe:animate-spin" /></>
          ) : (
            <>Submit Enquiry <ArrowRight aria-hidden="true" className="size-5 text-[#f7c971] motion-safe:transition-transform motion-safe:group-hover:translate-x-1" /></>
          )}
        </button>
      </div>
    </form>
  );
}

