document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const signupLink = document.getElementById('signupLink');
    const signupModal = document.getElementById('signupModal');
    const closeModal = document.getElementById('closeModal');
    
    const googleBtn = document.querySelector('.google-btn');
    const facebookBtn = document.querySelector('.facebook-btn');
    const phoneBtn = document.querySelector('.phone-btn');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelector('input[type="password"]').value;
        
        showLoadingAnimation(this.querySelector('.submit-btn'));
        
        setTimeout(() => {
            console.log('ログイン試行:', { email, password });
            showNotification('ログインに成功しました！', 'success');
            
            setTimeout(() => {
                window.location.href = '#dashboard';
            }, 1500);
        }, 1500);
    });
    
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const inputs = this.querySelectorAll('input');
        const formData = {};
        
        inputs.forEach(input => {
            if (input.type === 'radio') {
                if (input.checked) {
                    formData[input.name] = input.value;
                }
            } else {
                formData[input.placeholder] = input.value;
            }
        });
        
        const passwords = this.querySelectorAll('input[type="password"]');
        if (passwords[0].value !== passwords[1].value) {
            showNotification('パスワードが一致しません', 'error');
            return;
        }
        
        showLoadingAnimation(this.querySelector('.submit-btn'));
        
        setTimeout(() => {
            console.log('新規登録:', formData);
            showNotification('アカウントが作成されました！', 'success');
            signupModal.style.display = 'none';
            resetForm(signupForm);
        }, 1500);
    });
    
    signupLink.addEventListener('click', function(e) {
        e.preventDefault();
        signupModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
    
    closeModal.addEventListener('click', function() {
        signupModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        resetForm(signupForm);
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === signupModal) {
            signupModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            resetForm(signupForm);
        }
    });
    
    googleBtn.addEventListener('click', function() {
        handleSocialLogin('Google');
    });
    
    facebookBtn.addEventListener('click', function() {
        handleSocialLogin('Facebook');
    });
    
    phoneBtn.addEventListener('click', function() {
        handlePhoneLogin();
    });
    
    function handleSocialLogin(provider) {
        showLoadingAnimation(event.target);
        
        setTimeout(() => {
            console.log(`${provider}でログイン`);
            showNotification(`${provider}でログインしています...`, 'info');
            
            setTimeout(() => {
                window.location.href = `#${provider.toLowerCase()}-auth`;
            }, 1000);
        }, 500);
    }
    
    function handlePhoneLogin() {
        const phoneNumber = prompt('電話番号を入力してください（例: 090-1234-5678）:');
        
        if (phoneNumber) {
            if (!validatePhoneNumber(phoneNumber)) {
                showNotification('有効な電話番号を入力してください', 'error');
                return;
            }
            
            showNotification('認証コードを送信しました', 'success');
            
            setTimeout(() => {
                const code = prompt('受信した6桁の認証コードを入力してください:');
                
                if (code && code.length === 6) {
                    console.log('電話番号認証:', { phoneNumber, code });
                    showNotification('認証に成功しました！', 'success');
                    
                    setTimeout(() => {
                        window.location.href = '#dashboard';
                    }, 1500);
                } else {
                    showNotification('認証コードが正しくありません', 'error');
                }
            }, 1000);
        }
    }
    
    function validatePhoneNumber(phone) {
        const phoneRegex = /^(0[5-9]0-?[0-9]{4}-?[0-9]{4}|0[1-9]{2}-?[0-9]{3}-?[0-9]{4})$/;
        return phoneRegex.test(phone.replace(/-/g, ''));
    }
    
    function showLoadingAnimation(button) {
        const originalText = button.textContent;
        button.disabled = true;
        button.innerHTML = '<span class="loading-spinner"></span>処理中...';
        
        setTimeout(() => {
            button.disabled = false;
            button.textContent = originalText;
        }, 1500);
    }
    
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        const style = document.createElement('style');
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 25px;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 2000;
                animation: slideInRight 0.3s ease;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            }
            
            .notification.success {
                background: linear-gradient(135deg, #10B981, #059669);
            }
            
            .notification.error {
                background: linear-gradient(135deg, #EF4444, #DC2626);
            }
            
            .notification.info {
                background: linear-gradient(135deg, #3B82F6, #2563EB);
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            .loading-spinner {
                display: inline-block;
                width: 14px;
                height: 14px;
                border: 2px solid rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                border-top-color: white;
                animation: spin 0.8s linear infinite;
                margin-right: 8px;
                vertical-align: middle;
            }
            
            @keyframes spin {
                to {
                    transform: rotate(360deg);
                }
            }
        `;
        
        if (!document.querySelector('style[data-notification]')) {
            style.setAttribute('data-notification', 'true');
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    function resetForm(form) {
        form.reset();
        const inputs = form.querySelectorAll('input');
        inputs.forEach(input => {
            input.classList.remove('error');
        });
    }
    
    const inputFields = document.querySelectorAll('.input-field');
    inputFields.forEach(field => {
        field.addEventListener('input', function() {
            if (this.value.trim() !== '') {
                this.style.borderColor = '#10B981';
            } else {
                this.style.borderColor = '#ddd';
            }
        });
        
        field.addEventListener('blur', function() {
            if (this.value.trim() === '' && this.hasAttribute('required')) {
                this.style.borderColor = '#EF4444';
            }
        });
    });
    
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    passwordInputs.forEach(input => {
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'password-toggle';
        toggleBtn.innerHTML = '👁';
        toggleBtn.style.cssText = `
            position: absolute;
            right: 10px;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            cursor: pointer;
            padding: 5px;
            font-size: 18px;
        `;
        
        const wrapper = document.createElement('div');
        wrapper.style.position = 'relative';
        input.parentNode.insertBefore(wrapper, input);
        wrapper.appendChild(input);
        wrapper.appendChild(toggleBtn);
        
        toggleBtn.addEventListener('click', function() {
            if (input.type === 'password') {
                input.type = 'text';
                this.innerHTML = '👁‍🗨';
            } else {
                input.type = 'password';
                this.innerHTML = '👁';
            }
        });
    });
    
    console.log('Tinder風ログイン画面が初期化されました');
});