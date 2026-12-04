export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      ai_requests: {
        Row: {
          created_at: string
          error_code: string | null
          id: string
          latency_ms: number | null
          question: string
          request_key: string
          retrieved_sources: NonNullable<Json>
          status: string
          thread_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_code?: string | null
          id?: string
          latency_ms?: number | null
          question: string
          request_key: string
          retrieved_sources?: NonNullable<Json>
          status?: string
          thread_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          error_code?: string | null
          id?: string
          latency_ms?: number | null
          question?: string
          request_key?: string
          retrieved_sources?: NonNullable<Json>
          status?: string
          thread_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_requests_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "threads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      evaluation_results: {
        Row: {
          answer: string
          case_id: string
          citations_valid: boolean
          created_at: string
          error: string | null
          expected_sources: string[]
          human_review: string
          id: string
          latency_ms: number | null
          question: string
          retrieved_sources: string[]
          source_recall: boolean
          status: string
          unsupported_handled: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answer?: string
          case_id: string
          citations_valid?: boolean
          created_at?: string
          error?: string | null
          expected_sources?: string[]
          human_review?: string
          id?: string
          latency_ms?: number | null
          question: string
          retrieved_sources?: string[]
          source_recall?: boolean
          status?: string
          unsupported_handled?: boolean
          user_id: string
        }
        Update: {
          answer?: string
          case_id?: string
          citations_valid?: boolean
          created_at?: string
          error?: string | null
          expected_sources?: string[]
          human_review?: string
          id?: string
          latency_ms?: number | null
          question?: string
          retrieved_sources?: string[]
          source_recall?: boolean
          status?: string
          unsupported_handled?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "evaluation_results_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      feedback: {
        Row: {
          created_at: string
          helpful: boolean
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          helpful: boolean
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          helpful?: boolean
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "feedback_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feedback_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      knowledge_chunks: {
        Row: {
          content: string
          document_id: string
          embedding: number[]
          id: string
          ordinal: number
          version: string
        }
        ComputedFields: never
        Insert: {
          content: string
          document_id: string
          embedding: number[]
          id?: string
          ordinal: number
          version: string
        }
        Update: {
          content?: string
          document_id?: string
          embedding?: number[]
          id?: string
          ordinal?: number
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_chunks_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "knowledge_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_documents: {
        Row: {
          category: string
          content: string
          created_by: string | null
          effective_date: string
          id: string
          indexed_version: string | null
          owner: string
          processing_status: string
          status: string
          summary: string
          synthetic: boolean
          title: string
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          category: string
          content: string
          created_by?: string | null
          effective_date?: string
          id?: string
          indexed_version?: string | null
          owner: string
          processing_status?: string
          status?: string
          summary?: string
          synthetic?: boolean
          title: string
          updated_at?: string
          version?: string
        }
        Update: {
          category?: string
          content?: string
          created_by?: string | null
          effective_date?: string
          id?: string
          indexed_version?: string | null
          owner?: string
          processing_status?: string
          status?: string
          summary?: string
          synthetic?: boolean
          title?: string
          updated_at?: string
          version?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          citations_valid: boolean | null
          created_at: string
          id: string
          latency_ms: number | null
          parts: NonNullable<Json>
          role: string
          sources: NonNullable<Json>
          thread_id: string
          unsupported: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          citations_valid?: boolean | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          parts?: NonNullable<Json>
          role: string
          sources?: NonNullable<Json>
          thread_id: string
          unsupported?: boolean
          user_id: string
        }
        Update: {
          citations_valid?: boolean | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          parts?: NonNullable<Json>
          role?: string
          sources?: NonNullable<Json>
          thread_id?: string
          unsupported?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "threads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string
          display_name: string
          preferences: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string
          display_name?: string
          preferences?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string
          display_name?: string
          preferences?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      threads: {
        Row: {
          created_at: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "threads_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      match_knowledge: {
        Args: { _embedding: number[]; _limit?: number }
        Returns: {
          chunk_id: string
          content: string
          document_id: string
          similarity: number
          title: string
          version: string
        }[]
      }
      replace_knowledge_index: {
        Args: { _chunks: Json; _document: string; _version: string }
        Returns: undefined
      }
      reserve_miles_request: {
        Args: {
          _key?: string
          _question?: string
          _thread?: string
          _user: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
