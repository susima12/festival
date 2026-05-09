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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      applications: {
        Row: {
          age_category: string | null
          attachment_path: string | null
          city: string | null
          competition_id: string
          competition_slug: string
          consent_given: boolean
          country: string | null
          created_at: string
          duration_minutes: number | null
          email: string
          extra_fields: Json
          id: string
          leader_full_name: string
          nomination: string | null
          notes: string | null
          organization: string | null
          participant_name: string
          participants_count: number | null
          payment_amount: number | null
          payment_receipt_path: string | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          performance_title: string | null
          phone: string
          status: Database["public"]["Enums"]["application_status"]
          updated_at: string
          video_url: string | null
        }
        Insert: {
          age_category?: string | null
          attachment_path?: string | null
          city?: string | null
          competition_id: string
          competition_slug: string
          consent_given?: boolean
          country?: string | null
          created_at?: string
          duration_minutes?: number | null
          email: string
          extra_fields?: Json
          id?: string
          leader_full_name: string
          nomination?: string | null
          notes?: string | null
          organization?: string | null
          participant_name: string
          participants_count?: number | null
          payment_amount?: number | null
          payment_receipt_path?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          performance_title?: string | null
          phone: string
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          age_category?: string | null
          attachment_path?: string | null
          city?: string | null
          competition_id?: string
          competition_slug?: string
          consent_given?: boolean
          country?: string | null
          created_at?: string
          duration_minutes?: number | null
          email?: string
          extra_fields?: Json
          id?: string
          leader_full_name?: string
          nomination?: string | null
          notes?: string | null
          organization?: string | null
          participant_name?: string
          participants_count?: number | null
          payment_amount?: number | null
          payment_receipt_path?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          performance_title?: string | null
          phone?: string
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "applications_competition_id_fkey"
            columns: ["competition_id"]
            isOneToOne: false
            referencedRelation: "competitions"
            referencedColumns: ["id"]
          },
        ]
      }
      competitions: {
        Row: {
          accepting_applications: boolean
          age_categories: string[] | null
          color: string | null
          created_at: string
          description: string | null
          display_order: number
          fee_amount: number | null
          icon: string | null
          id: string
          nominations: string[] | null
          short_description: string | null
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          accepting_applications?: boolean
          age_categories?: string[] | null
          color?: string | null
          created_at?: string
          description?: string | null
          display_order?: number
          fee_amount?: number | null
          icon?: string | null
          id?: string
          nominations?: string[] | null
          short_description?: string | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          accepting_applications?: boolean
          age_categories?: string[] | null
          color?: string | null
          created_at?: string
          description?: string | null
          display_order?: number
          fee_amount?: number | null
          icon?: string | null
          id?: string
          nominations?: string[] | null
          short_description?: string | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      jury_members: {
        Row: {
          bio: string | null
          country: string | null
          created_at: string
          display_order: number
          full_name: string
          id: string
          photo_url: string | null
          regalia: string | null
          title: string | null
          updated_at: string
        }
        Insert: {
          bio?: string | null
          country?: string | null
          created_at?: string
          display_order?: number
          full_name: string
          id?: string
          photo_url?: string | null
          regalia?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          bio?: string | null
          country?: string | null
          created_at?: string
          display_order?: number
          full_name?: string
          id?: string
          photo_url?: string | null
          regalia?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      news: {
        Row: {
          content: string | null
          cover_url: string | null
          created_at: string
          excerpt: string | null
          id: string
          is_published: boolean
          published_at: string
          title: string
          updated_at: string
        }
        Insert: {
          content?: string | null
          cover_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          is_published?: boolean
          published_at?: string
          title: string
          updated_at?: string
        }
        Update: {
          content?: string | null
          cover_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          is_published?: boolean
          published_at?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      partners: {
        Row: {
          created_at: string
          display_order: number
          id: string
          logo_url: string | null
          name: string
          partnership_type: string | null
          updated_at: string
          website_url: string | null
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          logo_url?: string | null
          name: string
          partnership_type?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          logo_url?: string | null
          name?: string
          partnership_type?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      payment_details: {
        Row: {
          bank_account: string | null
          bank_name: string | null
          bik: string | null
          correspondent_account: string | null
          id: string
          inn: string | null
          is_active: boolean
          kpp: string | null
          legal_address: string | null
          notes: string | null
          ogrn: string | null
          organization_name: string
          payment_purpose: string | null
          postal_address: string | null
          updated_at: string
        }
        Insert: {
          bank_account?: string | null
          bank_name?: string | null
          bik?: string | null
          correspondent_account?: string | null
          id?: string
          inn?: string | null
          is_active?: boolean
          kpp?: string | null
          legal_address?: string | null
          notes?: string | null
          ogrn?: string | null
          organization_name: string
          payment_purpose?: string | null
          postal_address?: string | null
          updated_at?: string
        }
        Update: {
          bank_account?: string | null
          bank_name?: string | null
          bik?: string | null
          correspondent_account?: string | null
          id?: string
          inn?: string | null
          is_active?: boolean
          kpp?: string | null
          legal_address?: string | null
          notes?: string | null
          ogrn?: string | null
          organization_name?: string
          payment_purpose?: string | null
          postal_address?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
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
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      application_status: "new" | "review" | "accepted" | "rejected"
      payment_status: "pending" | "paid" | "waived"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: ["admin", "moderator", "user"],
      application_status: ["new", "review", "accepted", "rejected"],
      payment_status: ["pending", "paid", "waived"],
    },
  },
} as const
