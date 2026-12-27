/**
 * Types for the Supabase "bharat-darshan" database (public schema), produced by Supabase's type
 * generator. Regenerate them whenever the schema changes.
 */

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Table<Row, Required extends keyof Row> = {
  Row: Row;
  Insert: Pick<Row, Required> & Partial<Omit<Row, Required>>;
  Update: Partial<Row>;
  Relationships: [];
};

export type Database = {
  __InternalSupabase: { PostgrestVersion: "17.2" };
  public: {
    Tables: {
      saved_items: Table<
        { user_id: string; list: string; ref: string; created_at: string },
        "list" | "ref"
      >;
      itineraries: Table<
        {
          user_id: string;
          id: string;
          data: Json;
          share_id: string | null;
          created_at: string;
          updated_at: string;
        },
        "id" | "data"
      >;
      collections: Table<
        {
          user_id: string;
          id: string;
          name: string;
          description: string | null;
          created_at: string;
        },
        "id" | "name"
      >;
      collection_items: Table<
        {
          user_id: string;
          collection_id: string;
          ref: string;
          position: number;
          created_at: string;
        },
        "collection_id" | "ref"
      >;
      notes: Table<
        {
          user_id: string;
          id: string;
          title: string;
          body: string;
          place: string | null;
          date: string | null;
          created_at: string;
        },
        "id" | "title" | "body"
      >;
      photos: Table<
        {
          user_id: string;
          id: string;
          caption: string;
          place: string | null;
          storage_path: string;
          created_at: string;
        },
        "id" | "caption" | "storage_path"
      >;
    };
    Views: { [_ in never]: never };
    Functions: {
      share_itinerary: { Args: { trip_id: string }; Returns: string | null };
      unshare_itinerary: { Args: { trip_id: string }; Returns: undefined };
      get_shared_trip: { Args: { share: string }; Returns: Json | null };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
