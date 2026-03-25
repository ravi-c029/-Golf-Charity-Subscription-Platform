export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      charities: {
        Row: {
          id: string
          name: string
          description: string | null
          image_url: string | null
          website: string | null
          is_featured: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          image_url?: string | null
          website?: string | null
          is_featured?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          image_url?: string | null
          website?: string | null
          is_featured?: boolean
          created_at?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          role: 'subscriber' | 'admin'
          subscription_status: 'active' | 'inactive' | 'lapsed' | 'cancelled'
          subscription_plan: 'monthly' | 'yearly' | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          charity_id: string | null
          charity_contribution_pct: number
          created_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          role?: 'subscriber' | 'admin'
          subscription_status?: 'active' | 'inactive' | 'lapsed' | 'cancelled'
          subscription_plan?: 'monthly' | 'yearly' | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          charity_id?: string | null
          charity_contribution_pct?: number
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          role?: 'subscriber' | 'admin'
          subscription_status?: 'active' | 'inactive' | 'lapsed' | 'cancelled'
          subscription_plan?: 'monthly' | 'yearly' | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          charity_id?: string | null
          charity_contribution_pct?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "users_charity_id_fkey"
            columns: ["charity_id"]
            isOneToOne: false
            referencedRelation: "charities"
            referencedColumns: ["id"]
          }
        ]
      }
      scores: {
        Row: {
          id: string
          user_id: string
          score: number
          scored_at: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          score: number
          scored_at: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          score?: number
          scored_at?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scores_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      draws: {
        Row: {
          id: string
          month: number
          year: number
          drawn_numbers: number[]
          status: 'simulation' | 'published'
          jackpot_amount: number
          jackpot_carried_forward: number
          algorithm_type: 'random' | 'weighted_least' | 'weighted_most'
          subscriber_count: number
          total_pool: number
          created_at: string
        }
        Insert: {
          id?: string
          month: number
          year: number
          drawn_numbers: number[]
          status?: 'simulation' | 'published'
          jackpot_amount?: number
          jackpot_carried_forward?: number
          algorithm_type?: 'random' | 'weighted_least' | 'weighted_most'
          subscriber_count?: number
          total_pool?: number
          created_at?: string
        }
        Update: {
          id?: string
          month?: number
          year?: number
          drawn_numbers?: number[]
          status?: 'simulation' | 'published'
          jackpot_amount?: number
          jackpot_carried_forward?: number
          algorithm_type?: 'random' | 'weighted_least' | 'weighted_most'
          subscriber_count?: number
          total_pool?: number
          created_at?: string
        }
        Relationships: []
      }
      draw_entries: {
        Row: {
          id: string
          draw_id: string
          user_id: string
          user_scores: number[]
          match_count: number
          prize_tier: 'none' | 'three_match' | 'four_match' | 'five_match'
          prize_amount: number
          created_at: string
        }
        Insert: {
          id?: string
          draw_id: string
          user_id: string
          user_scores: number[]
          match_count?: number
          prize_tier?: 'none' | 'three_match' | 'four_match' | 'five_match'
          prize_amount?: number
          created_at?: string
        }
        Update: {
          id?: string
          draw_id?: string
          user_id?: string
          user_scores?: number[]
          match_count?: number
          prize_tier?: 'none' | 'three_match' | 'four_match' | 'five_match'
          prize_amount?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "draw_entries_draw_id_fkey"
            columns: ["draw_id"]
            isOneToOne: false
            referencedRelation: "draws"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "draw_entries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      winners: {
        Row: {
          id: string
          draw_entry_id: string
          user_id: string
          draw_id: string
          proof_url: string | null
          verification_status: 'pending' | 'approved' | 'rejected'
          payout_status: 'pending' | 'paid'
          admin_notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          draw_entry_id: string
          user_id: string
          draw_id: string
          proof_url?: string | null
          verification_status?: 'pending' | 'approved' | 'rejected'
          payout_status?: 'pending' | 'paid'
          admin_notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          draw_entry_id?: string
          user_id?: string
          draw_id?: string
          proof_url?: string | null
          verification_status?: 'pending' | 'approved' | 'rejected'
          payout_status?: 'pending' | 'paid'
          admin_notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "winners_draw_entry_id_fkey"
            columns: ["draw_entry_id"]
            isOneToOne: false
            referencedRelation: "draw_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "winners_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "winners_draw_id_fkey"
            columns: ["draw_id"]
            isOneToOne: false
            referencedRelation: "draws"
            referencedColumns: ["id"]
          }
        ]
      }
      charity_events: {
        Row: {
          id: string
          charity_id: string
          title: string
          event_date: string | null
          description: string | null
          created_at: string
        }
        Insert: {
          id?: string
          charity_id: string
          title: string
          event_date?: string | null
          description?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          charity_id?: string
          title?: string
          event_date?: string | null
          description?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "charity_events_charity_id_fkey"
            columns: ["charity_id"]
            isOneToOne: false
            referencedRelation: "charities"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never
