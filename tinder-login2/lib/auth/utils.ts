import { createClient } from '@/lib/supabase/client'
import type { Database, AuthProvider } from '@/lib/types/database.types'

type Profile = Database['public']['Tables']['profiles']['Row']
type PhoneVerification = Database['public']['Tables']['phone_verifications']['Row']

/**
 * ユーザープロファイル取得
 */
export async function getUserProfile(userId: string): Promise<Profile | null> {
  const supabase = createClient()
  
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
  
  if (error) {
    console.error('プロファイル取得エラー:', error)
    return null
  }
  
  return data
}

/**
 * ユーザープロファイル作成/更新
 */
export async function upsertUserProfile(profile: Database['public']['Tables']['profiles']['Insert']): Promise<Profile | null> {
  const supabase = createClient()
  
  const { data, error } = await supabase
    .from('profiles')
    .upsert(profile)
    .select()
    .single()
  
  if (error) {
    console.error('プロファイル作成/更新エラー:', error)
    return null
  }
  
  return data
}

/**
 * 電話番号認証コード生成
 */
export function generateVerificationCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

/**
 * 電話番号認証レコード作成
 */
export async function createPhoneVerification(phone: string): Promise<PhoneVerification | null> {
  const supabase = createClient()
  const verificationCode = generateVerificationCode()
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10分後に期限切れ
  
  // 既存の認証レコードがあれば削除
  await supabase
    .from('phone_verifications')
    .delete()
    .eq('phone', phone)
  
  const { data, error } = await supabase
    .from('phone_verifications')
    .insert({
      phone,
      verification_code: verificationCode,
      expires_at: expiresAt.toISOString(),
    })
    .select()
    .single()
  
  if (error) {
    console.error('電話番号認証レコード作成エラー:', error)
    return null
  }
  
  return data
}

/**
 * 電話番号認証コード検証
 */
export async function verifyPhoneCode(phone: string, code: string): Promise<boolean> {
  const supabase = createClient()
  
  // 認証レコード取得
  const { data: verification, error } = await supabase
    .from('phone_verifications')
    .select('*')
    .eq('phone', phone)
    .eq('verification_code', code)
    .single()
  
  if (error || !verification) {
    console.error('認証コード検証エラー:', error)
    return false
  }
  
  // 期限切れチェック
  if (new Date(verification.expires_at) < new Date()) {
    console.error('認証コードが期限切れです')
    return false
  }
  
  // 試行回数チェック
  if (verification.attempts >= 10) {
    console.error('認証コードの試行回数が上限に達しました')
    return false
  }
  
  // 認証成功時のレコード更新
  await supabase
    .from('phone_verifications')
    .update({ 
      verified: true,
      attempts: verification.attempts + 1 
    })
    .eq('id', verification.id)
  
  return true
}

/**
 * 日本の携帯電話番号バリデーション
 */
export function validateJapanesePhoneNumber(phone: string): boolean {
  // +81形式の日本の携帯電話番号をチェック
  const phoneRegex = /^\+81[0-9]{10,11}$/
  return phoneRegex.test(phone)
}

/**
 * 電話番号を国際形式に変換
 */
export function convertToInternationalPhone(phone: string): string {
  // 日本の電話番号を+81形式に変換
  const cleaned = phone.replace(/[-\s]/g, '') // ハイフンとスペースを除去
  
  if (cleaned.startsWith('0')) {
    // 090-1234-5678 → +819012345678
    return `+81${cleaned.substring(1)}`
  } else if (cleaned.startsWith('+81')) {
    // 既に国際形式の場合はそのまま
    return cleaned
  }
  
  return cleaned
}

/**
 * ユーザーイベントログ記録
 */
export async function logUserEvent(
  eventType: Database['public']['Tables']['user_events']['Insert']['event_type'],
  eventData?: Record<string, any>,
  userId?: string
) {
  const supabase = createClient()
  
  const { error } = await supabase
    .from('user_events')
    .insert({
      user_id: userId || null,
      event_type: eventType,
      event_data: eventData || null,
      page_url: typeof window !== 'undefined' ? window.location.href : null,
      referrer: typeof document !== 'undefined' ? document.referrer : null,
      created_at: new Date().toISOString(),
    })
  
  if (error) {
    console.error('ユーザーイベントログエラー:', error)
  }
}

/**
 * 認証プロバイダー名の日本語変換
 */
export function getProviderDisplayName(provider: AuthProvider): string {
  const providerNames: Record<AuthProvider, string> = {
    phone: '電話番号',
    google: 'Google',
    facebook: 'Facebook', 
    apple: 'Apple',
  }
  
  return providerNames[provider] || provider
}