# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Enquiries

Set `VITE_API_BASE_URL` and, if needed, `VITE_ENQUIRY_ENDPOINT` when an enquiry backend is available. See [.env.example](.env.example). The frontend uses the existing JSON POST request and treats an HTTP 2xx response as acceptance. Without a configured API, the form offers a pre-filled email draft for the visitor to review and send.

The request retains the existing keys `name`, `mobile`, `email`, `business`, `enquiryType`, `message` and `source` (`"website"`). Optional `location` and `eventType` fields are included when supplied. `eventType` is sent only for `"Events & Catering"`. The supported service names and event categories are in [constants.js](src/utils/constants.js). Confirm these values and the two optional fields with the backend team before enabling production submissions. The server should validate all submitted fields.

