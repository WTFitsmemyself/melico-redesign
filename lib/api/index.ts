import { mockApi } from "./mock";

/**
 * Single seam between UI and data. To go live, implement this interface against
 * the real endpoints (see README → «اتصال به API واقعی») and reassign `api`.
 * Nothing in the components imports the mock directly.
 */
export type MelicoApi = typeof mockApi;

export const api: MelicoApi = mockApi;
export const isDemoData = true;

export * from "./types";
export * from "./data";
