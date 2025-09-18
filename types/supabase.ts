/*
 * Supabase type definitions for the Remote Hands Alaska company dashboard.
 *
 * The core concepts include company locations, photos associated with a location,
 * service requests filed against those locations, payments for purchasing credits,
 * and the credits themselves.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      /**
       * Tracks how many credits a user has available to spend. Credits are
       * consumed when a company creates a service request or purchases add‑on services.
       */
      credits: {
        Row: {
          created_at: string;
          id: number;
          credits: number;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: number;
          credits?: number;
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: number;
          credits?: number;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "credits_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          }
        ];
      };

      /**
       * Physical sites where services may be requested. Each location is owned by a user.
       */
      locations: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string | null;
          address: string | null;
          lat: number | null;
          lng: number | null;
          grid_square: string | null;
          region: string | null;
          status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          description?: string | null;
          address?: string | null;
          lat?: number | null;
          lng?: number | null;
          grid_square?: string | null;
          region?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          description?: string | null;
          address?: string | null;
          lat?: number | null;
          lng?: number | null;
          grid_square?: string | null;
          region?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "locations_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          }
        ];
      };

      /**
       * Stores photos associated with a location for documentation and visual context.
       */
      location_photos: {
        Row: {
          id: string;
          location_id: string;
          uri: string;
          caption: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          location_id: string;
          uri: string;
          caption?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          location_id?: string;
          uri?: string;
          caption?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "location_photos_location_id_fkey";
            columns: ["location_id"];
            referencedRelation: "locations";
            referencedColumns: ["id"];
          }
        ];
      };

      /**
       * Requests submitted by companies to dispatch field technicians to a specific location.
       */
      service_requests: {
        Row: {
          id: string;
          location_id: string;
          user_id: string;
          description: string | null;
          status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          location_id: string;
          user_id: string;
          description?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          location_id?: string;
          user_id?: string;
          description?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "service_requests_location_id_fkey";
          columns: ["location_id"];
            referencedRelation: "locations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "service_requests_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          }
        ];
      };

      /**
       * Transaction records for purchasing or refunding credits. Useful for
       * auditing and financial reporting.
       */
      payments: {
        Row: {
          id: string;
          user_id: string;
          credits: number;
          amount_usd: number;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          credits: number;
          amount_usd: number;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          credits?: number;
          amount_usd?: number;
          status?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "payments_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
}