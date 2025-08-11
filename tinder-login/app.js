const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const loginForm = document.getElementById('loginForm');

const errorFor = (name) => document.querySelector(`[data-error-for="${name}"]`);

function validateEmail(value) {
  return /\S+@\S+\.\S+/.test(value);
}

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  let valid = true;
  errorFor('email').textContent = '';
  errorFor('password').textContent = '';

  if (!validateEmail(email)) {
    errorFor('email').textContent = '有効なメールアドレスを入力してください';
    valid = false;
  }
  if (password.length < 8) {
    errorFor('password').textContent = '8文字以上のパスワードを入力してください';
    valid = false;
  }

  if (!valid) return;

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || 'ログインに失敗しました');
    }
    const user = await res.json();
    alert('ログイン成功！ ' + user.email);
  } catch (err) {
    alert('ログインに失敗しました: ' + err.message);
  }
});

// ソーシャルログインのダミーハンドラ
['phoneLogin', 'appleLogin', 'googleLogin', 'facebookLogin', 'createAccount']
  .forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', async () => {
      if (id === 'createAccount') {
        const email = prompt('メールアドレスを入力してください');
        const password = prompt('パスワードを8文字以上で入力してください');
        if (!email || !password) return;
        try {
          const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email, password })
          });
          if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            throw new Error(data.error || '登録に失敗しました');
          }
          const user = await res.json();
          alert('登録完了！ ' + user.email);
        } catch (err) {
          alert('登録エラー: ' + err.message);
        }
      } else {
        alert(`${el.textContent.trim()} (未実装)`);
      }
    });
  });
