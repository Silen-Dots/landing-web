import { LOCAL_API, PRODUCTION_API } from "./endpoints";

export const BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim() || (import.meta.env.PROD ? PRODUCTION_API : LOCAL_API);
