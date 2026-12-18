import React, { useState } from 'react';
import { Lock, Mail, User } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';

interface AuthPageProps {
  t: TranslationBundle;
  onAuthSuccess: (name: string, email: string) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ t, onAuthSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    const displayName = isRegister && name.trim() ? name.trim() : email.split('@')[0];
    onAuthSuccess(displayName, email.trim());
  };

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 460 }}>
        <div className="card">
          <h1 style={{ margin: '0 0 18px', fontSize: '1.5rem', color: '#142F48' }}>
            {isRegister ? t.auth.registerTitle : t.auth.loginTitle}
          </h1>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {isRegister && (
              <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{t.auth.nameLabel}</span>
                <div style={{ position: 'relative' }}>
                  <User
                    size={16}
                    color="#64748B"
                    style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
                  />
                  <input
                    type="text"
                    className="input-control"
                    style={{ paddingLeft: 36 }}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </label>
            )}

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{t.auth.emailLabel}</span>
              <div style={{ position: 'relative' }}>
                <Mail
                  size={16}
                  color="#64748B"
                  style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="email"
                  className="input-control"
                  style={{ paddingLeft: 36 }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{t.auth.passwordLabel}</span>
              <div style={{ position: 'relative' }}>
                <Lock
                  size={16}
                  color="#64748B"
                  style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="password"
                  className="input-control"
                  style={{ paddingLeft: 36 }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={4}
                />
              </div>
            </label>

            <button type="submit" className="btn btn-primary" style={{ marginTop: 6 }}>
              {isRegister ? t.auth.registerBtn : t.auth.loginBtn}
            </button>
          </form>

          <button
            className="nav-link"
            style={{ width: '100%', marginTop: 14, textAlign: 'center' }}
            onClick={() => setIsRegister((prev) => !prev)}
          >
            {isRegister ? t.auth.switchToLogin : t.auth.switchToRegister}
          </button>
        </div>
      </div>
    </section>
  );
};
