import { useContext } from "react";
import { EnquiryContext } from "./enquiryStore";

export function useEnquiry() {
  const context = useContext(EnquiryContext);

  if (!context) {
    throw new Error("useEnquiry must be used within an EnquiryProvider.");
  }

  return context;
}
