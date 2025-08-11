// Supabaseデータベースの型定義（design.mdの仕様に基づく）

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

// 認証プロバイダーの型
export type AuthProvider = 'google' | 'facebook' | 'apple' | 'phone'

// ログイン方法の型
export type LoginMethod = 'phone' | 'google' | 'facebook' | 'apple'

// イベントタイプの型
export type EventType = 
  | 'page_view' 
  | 'login_attempt' 
  | 'login_success' 
  | 'login_failure'
  | 'login' 
  | 'logout'
  | 'login_error'
  | 'logout_attempt'
  | 'signup_attempt' 
  | 'signup_success' 
  | 'signup_failure'
  | 'phone_verification_sent' 
  | 'phone_verification_success' 
  | 'phone_verification_failure'
  | 'social_login_attempt' 
  | 'social_login_success' 
  | 'social_login_failure'

// データベーステーブルの型定義
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string | null
          phone: string | null
          name: string
          avatar_url: string | null
          provider: AuthProvider
          created_at: string
          updated_at: string
          last_login_at: string
          is_verified: boolean
        }
        Insert: {
          id: string
          email?: string | null
          phone?: string | null
          name: string
          avatar_url?: string | null
          provider?: AuthProvider
          created_at?: string
          updated_at?: string
          last_login_at?: string
          is_verified?: boolean
        }
        Update: {
          id?: string
          email?: string | null
          phone?: string | null
          name?: string
          avatar_url?: string | null
          provider?: AuthProvider
          created_at?: string
          updated_at?: string
          last_login_at?: string
          is_verified?: boolean
        }
        Relationships: []
      }
      phone_verifications: {
        Row: {
          id: string
          phone: string
          verification_code: string
          expires_at: string
          attempts: number
          verified: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          phone: string
          verification_code: string
          expires_at: string
          attempts?: number
          verified?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          phone?: string
          verification_code?: string
          expires_at?: string
          attempts?: number
          verified?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_sessions: {
        Row: {
          id: string
          user_id: string | null
          device_info: string | null
          ip_address: string | null
          user_agent: string | null
          login_method: LoginMethod
          created_at: string
          expires_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          device_info?: string | null
          ip_address?: string | null
          user_agent?: string | null
          login_method: LoginMethod
          created_at?: string
          expires_at: string
        }
        Update: {
          id?: string
          user_id?: string | null
          device_info?: string | null
          ip_address?: string | null
          user_agent?: string | null
          login_method?: LoginMethod
          created_at?: string
          expires_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      user_events: {
        Row: {
          id: string
          user_id: string | null
          session_id: string | null
          event_type: EventType
          event_data: Json | null
          page_url: string | null
          referrer: string | null
          device_info: string | null
          ip_address: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          session_id?: string | null
          event_type: EventType
          event_data?: Json | null
          page_url?: string | null
          referrer?: string | null
          device_info?: string | null
          ip_address?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          session_id?: string | null
          event_type?: EventType
          event_data?: Json | null
          page_url?: string | null
          referrer?: string | null
          device_info?: string | null
          ip_address?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_events_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_events_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "user_sessions"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_authenticated: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_valid_phone: {
        Args: {
          phone_number: string
        }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}