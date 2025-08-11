// jest-domのカスタムマッチャーを追加
import '@testing-library/jest-dom'

// テスト環境用環境変数設定
process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test-project.supabase.co'
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-anon-key'
process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-role-key'

// グローバルモックの設定
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}))

// Next.js Image コンポーネントのモック
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props) => {
    // eslint-disable-next-line jsx-a11y/alt-text
    return <img {...props} />
  },
}))

// Supabase クライアントのモック
jest.mock('@/lib/supabase/client', () => ({
  createClient: jest.fn(() => ({
    auth: {
      signInWithOAuth: jest.fn(() => Promise.resolve({ data: {}, error: null })),
      signInWithOtp: jest.fn(() => Promise.resolve({ data: {}, error: null })),
      verifyOtp: jest.fn(() => Promise.resolve({ data: { user: { id: 'test-user' } }, error: null })),
      signOut: jest.fn(() => Promise.resolve({ error: null })),
      getSession: jest.fn(() => Promise.resolve({ data: { session: null }, error: null })),
      onAuthStateChange: jest.fn(() => ({ data: { subscription: { unsubscribe: jest.fn() } } })),
    },
    from: jest.fn(() => ({
      insert: jest.fn(() => Promise.resolve({ data: {}, error: null })),
      upsert: jest.fn(() => Promise.resolve({ data: {}, error: null })),
      select: jest.fn(() => Promise.resolve({ data: [], error: null })),
    })),
  })),
}))

// Supabase Auth Manager のモック
jest.mock('@/lib/auth/supabase-auth', () => ({
  SupabaseAuthManager: jest.fn().mockImplementation(() => ({
    signInWithGoogle: jest.fn(() => Promise.resolve({})),
    signInWithPhone: jest.fn(() => Promise.resolve({})),
    verifyOtp: jest.fn(() => Promise.resolve({})),
    signOut: jest.fn(() => Promise.resolve()),
    getSession: jest.fn(() => Promise.resolve({ session: null, user: null })),
    onAuthStateChange: jest.fn(() => ({ data: { subscription: { unsubscribe: jest.fn() } } })),
    logUserEvent: jest.fn(() => Promise.resolve()),
  })),
  supabaseAuth: {
    signInWithGoogle: jest.fn(() => Promise.resolve({})),
    signInWithPhone: jest.fn(() => Promise.resolve({})),
    verifyOtp: jest.fn(() => Promise.resolve({})),
    signOut: jest.fn(() => Promise.resolve()),
    getSession: jest.fn(() => Promise.resolve({ session: null, user: null })),
    onAuthStateChange: jest.fn(() => ({ data: { subscription: { unsubscribe: jest.fn() } } })),
    logUserEvent: jest.fn(() => Promise.resolve()),
  },
}))

// 認証Hooksのモック
jest.mock('@/lib/auth/hooks', () => ({
  useAuth: jest.fn(() => ({
    user: null,
    session: null,
    isAuthenticated: false,
    isLoading: false,
    signInWithGoogle: jest.fn(() => Promise.resolve({ success: true })),
    signInWithPhone: jest.fn(() => Promise.resolve({ success: true })),
    verifyOtp: jest.fn(() => Promise.resolve({ success: true })),
    signOut: jest.fn(() => Promise.resolve()),
  })),
  usePhoneAuth: jest.fn(() => ({
    step: 'phone',
    phoneNumber: '',
    isLoading: false,
    error: '',
    sendOtp: jest.fn(() => Promise.resolve({ success: true })),
    confirmOtp: jest.fn(() => Promise.resolve({ success: true })),
    resetFlow: jest.fn(),
    setError: jest.fn(),
  })),
  useRequireAuth: jest.fn(() => ({
    user: null,
    isLoading: false,
  })),
}))