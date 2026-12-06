import { useCallback } from "react";
import { EnquiryContext } from "./enquiryStore";
import { ENQUIRY_SERVICES, ENQUIRY_TYPES } from "../utils/constants";
import { scrollToId } from "../utils/scroll";

export const ENQUIRY_EVENT = "ssn-enquiry";

const LEGACY_TYPES = new Map([
  ["Coffee Machines", ENQUIRY_SERVICES.rental],
  ["Beverage Products", ENQUIRY_SERVICES.wholesale],
  ["Tea & Consumables", ENQUIRY_SERVICES.wholesale],
  ["Party & Event Orders", ENQUIRY_SERVICES.events],
]);

export function EnquiryProvider({ children }) {
  const requestEnquiry = useCallback((type = ENQUIRY_SERVICES.general, eventType) => {
    const selectedType = LEGACY_TYPES.get(type) ?? type;
    const enquiryType = ENQUIRY_TYPES.includes(selectedType) ? selectedType : ENQUIRY_SERVICES.general;
    window.dispatchEvent(new CustomEvent(ENQUIRY_EVENT, { detail: { type: enquiryType, eventType } }));
    scrollToId("contact");
  }, []);

  return (
    <EnquiryContext.Provider value={{ requestEnquiry }}>
      {children}
    </EnquiryContext.Provider>
  );
}

