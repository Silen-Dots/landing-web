const PRODUCTION_API = "https://api.silendot.com/api/v1";
const LOCAL_API = "http://localhost:3010/api/v1";

export const BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim() || (import.meta.env.PROD ? PRODUCTION_API : LOCAL_API);
