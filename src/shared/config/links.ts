const configured = import.meta.env.VITE_BUSINESS_PORTAL_URL?.trim() ?? "";

export const BUSINESS_PORTAL_URL = configured || (import.meta.env.DEV ? "http://localhost:5176" : "");

export const SUPPORT_EMAIL = "support@silendot.com";
