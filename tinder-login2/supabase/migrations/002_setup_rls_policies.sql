-- Row Level Security (RLS) ポリシーの設定
-- セキュリティとプライバシーの確保

-- RLSの有効化
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phone_verifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_events ENABLE ROW LEVEL SECURITY;

-- profiles テーブルのポリシー
-- ユーザーは自分のプロファイルのみ閲覧・更新可能
CREATE POLICY "Users can view own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- phone_verifications テーブルのポリシー
-- 認証中のユーザーのみ自分の電話番号認証データにアクセス可能
CREATE POLICY "Users can manage own phone verification" ON public.phone_verifications
    FOR ALL USING (
        -- 認証済みユーザーは自分の電話番号のレコードのみアクセス可能
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE profiles.id = auth.uid() 
            AND profiles.phone = phone_verifications.phone
        )
    );

-- 未認証ユーザーの電話番号認証（新規登録時）を許可
CREATE POLICY "Allow phone verification for signup" ON public.phone_verifications
    FOR INSERT WITH CHECK (true);  -- 新規登録時は制限なし

CREATE POLICY "Allow phone verification read for signup" ON public.phone_verifications
    FOR SELECT USING (true);  -- 認証コード確認時は制限なし

-- user_sessions テーブルのポリシー
-- ユーザーは自分のセッションのみ閲覧可能
CREATE POLICY "Users can view own sessions" ON public.user_sessions
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "System can manage user sessions" ON public.user_sessions
    FOR ALL USING (true);  -- システム（認証フロー）からの操作を許可

-- user_events テーブルのポリシー
-- ユーザーは自分のイベントのみ閲覧可能、システムは全て管理可能
CREATE POLICY "Users can view own events" ON public.user_events
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "System can manage user events" ON public.user_events
    FOR ALL USING (true);  -- システム（analytics）からの操作を許可

-- 管理者用のポリシー（将来的な管理機能用）
-- 現在は実装しないが、将来の拡張性を考慮してコメントで残す

/*
-- 管理者ロールの作成とポリシー（将来実装）
CREATE POLICY "Admins can view all profiles" ON public.profiles
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = auth.uid() 
            AND auth.users.raw_app_meta_data->>'role' = 'admin'
        )
    );
*/

-- セキュリティ関数の作成
-- 現在のユーザーが認証されているかチェック
CREATE OR REPLACE FUNCTION public.is_authenticated()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN auth.uid() IS NOT NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 電話番号の形式チェック関数
CREATE OR REPLACE FUNCTION public.is_valid_phone(phone_number TEXT)
RETURNS BOOLEAN AS $$
BEGIN
    -- 日本の携帯電話番号の形式をチェック（+81から始まる形式）
    RETURN phone_number ~ '^\+81[0-9]{10,11}$';
END;
$$ LANGUAGE plpgsql;