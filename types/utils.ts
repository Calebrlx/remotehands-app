import { Database } from "./supabase";

/** Core credit system */
export type creditsRow = Database["public"]["Tables"]["credits"]["Row"];

/** Location (a site / office / facility / village point) */
export type locationRow = Database["public"]["Tables"]["locations"]["Row"];
export type locationPhotoRow = Database["public"]["Tables"]["location_photos"]["Row"];

/** Service requests tied to a location */
export type serviceRequestRow =
  Database["public"]["Tables"]["service_requests"]["Row"];

/** Users from Supabase Auth */
export type userRow = {
  id: string;
  email?: string;
  created_at?: string;
};

/** Composite: Location with photos + requests */
export type locationWithRelations = locationRow & {
  photos: locationPhotoRow[];
  requests: serviceRequestRow[];
};

/** Credits and payments */
export type paymentRow = {
  id: string;
  user_id: string;
  credits: number;
  amount_usd: number;
  status: "pending" | "succeeded" | "failed" | "refunded";
  created_at: string;
};

/** Utility types for dashboard rendering */
export type dashboardSummary = {
  totalCredits: number;
  totalLocations: number;
  totalRequests: number;
  activeRequests: number;
};