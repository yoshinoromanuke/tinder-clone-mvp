-- Tinder認証システム用のテーブル作成
-- design.mdの仕様に基づいてテーブル構造を定義

-- ユーザープロファイルテーブル（Supabase auth.users を拡張）
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT,
    phone TEXT,
    name TEXT NOT NULL,
    avatar_url TEXT,
    provider TEXT NOT NULL DEFAULT 'phone',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_verified BOOLEAN DEFAULT FALSE,
    
    -- インデックス用の制約
    CONSTRAINT profiles_provider_check CHECK (provider IN ('google', 'facebook', 'apple', 'phone'))
);

-- 電話番号認証用テーブル
CREATE TABLE public.phone_verifications (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    phone TEXT NOT NULL,
    verification_code TEXT NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    attempts INTEGER DEFAULT 0,
    verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- インデックス
    CONSTRAINT phone_verifications_phone_key UNIQUE(phone),
    CONSTRAINT phone_verifications_attempts_check CHECK (attempts >= 0 AND attempts <= 10)
);

-- ユーザーセッション追跡テーブル（analytics用）
CREATE TABLE public.user_sessions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    device_info TEXT,
    ip_address INET,
    user_agent TEXT,
    login_method TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    
    CONSTRAINT user_sessions_login_method_check CHECK (login_method IN ('phone', 'google', 'facebook', 'apple'))
);

-- ユーザーイベント追跡テーブル（analytics用）
CREATE TABLE public.user_events (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    session_id UUID REFERENCES public.user_sessions(id) ON DELETE CASCADE,
    event_type TEXT NOT NULL,
    event_data JSONB,
    page_url TEXT,
    referrer TEXT,
    device_info TEXT,
    ip_address INET,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- イベントタイプの制約
    CONSTRAINT user_events_event_type_check CHECK (
        event_type IN (
            'page_view', 'login_attempt', 'login_success', 'login_failure',
            'signup_attempt', 'signup_success', 'signup_failure',
            'phone_verification_sent', 'phone_verification_success', 'phone_verification_failure',
            'social_login_attempt', 'social_login_success', 'social_login_failure'
        )
    )
);

-- インデックスの作成（パフォーマンス最適化）
CREATE INDEX idx_profiles_email ON public.profiles(email);
CREATE INDEX idx_profiles_phone ON public.profiles(phone);
CREATE INDEX idx_profiles_provider ON public.profiles(provider);
CREATE INDEX idx_phone_verifications_phone ON public.phone_verifications(phone);
CREATE INDEX idx_phone_verifications_expires_at ON public.phone_verifications(expires_at);
CREATE INDEX idx_user_sessions_user_id ON public.user_sessions(user_id);
CREATE INDEX idx_user_sessions_expires_at ON public.user_sessions(expires_at);
CREATE INDEX idx_user_events_user_id ON public.user_events(user_id);
CREATE INDEX idx_user_events_event_type ON public.user_events(event_type);
CREATE INDEX idx_user_events_created_at ON public.user_events(created_at);

-- updated_at自動更新のためのトリガー関数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- トリガーの設定
CREATE TRIGGER update_profiles_updated_at 
    BEFORE UPDATE ON public.profiles 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_phone_verifications_updated_at 
    BEFORE UPDATE ON public.phone_verifications 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();