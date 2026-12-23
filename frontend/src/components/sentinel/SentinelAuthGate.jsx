import React, { useState } from 'react';
import {
  Shield,
  Lock,
  Mail,
  User,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../services/api';
import '../../sentinel.css';

export const SentinelAuthGate = ({ onBack }) => {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup' | 'forgot'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetOtp, setResetOtp] = useState('');
  const [forgotStep, setForgotStep] = useState(1); // 1 = request OTP, 2 = reset password
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'forgot') {
      setSubmitting(true);
      try {
        if (forgotStep === 1) {
          const res = await api.forgotPassword(cleanEmail, 'member');
          setSuccessMsg(res.message || `6-digit recovery code sent to ${cleanEmail}. Check your email inbox.`);
          setForgotStep(2);
        } else {
          if (!resetOtp || resetOtp.trim().length !== 6) {
            setError('Please enter the 6-digit verification code sent to your email.');
            setSubmitting(false);
            return;
          }
          if (!password || password.length < 6) {
            setError('New password must be at least 6 characters long.');
            setSubmitting(false);
            return;
          }
          if (password !== confirmPassword) {
            setError('Passwords do not match.');
            setSubmitting(false);
            return;
          }
          const res = await api.resetPassword(cleanEmail, password, resetOtp.trim(), 'member');
          setSuccessMsg(res.message || 'Password updated! You can now sign in.');
          setMode('signin');
          setForgotStep(1);
          setResetOtp('');
          setPassword('');
          setConfirmPassword('');
        }
      } catch (err) {
        setError(err.message || 'Password recovery failed.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (mode === 'signup') {
      const cleanName = name.trim();
      if (!cleanName || cleanName.length < 2) {
        setError('Please enter your full name (minimum 2 characters).');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === 'signin') {
        await login(cleanEmail, password, 'member');
        setSuccessMsg('Authenticated! Launching Sentrix Console...');
      } else {
        await register({
          name: name.trim(),
          fullName: name.trim(),
          email: cleanEmail,
          password,
          confirmPassword
        });
        setSuccessMsg('Account created! Launching Sentrix Console...');
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        width: '100vw',
        minHeight: '100vh',
        background: 'radial-gradient(circle at top right, #0f172a 0%, #070b13 60%, #030712 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        color: '#f8fafc',
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
      }}
    >
      <div
        className="sentinel-panel"
        style={{
          width: '100%',
          maxWidth: '440px',
          padding: '32px',
          borderRadius: '18px',
          background: 'rgba(13, 19, 31, 0.92)',
          border: '1px solid rgba(6, 182, 212, 0.28)',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.6), 0 0 36px rgba(6, 182, 212, 0.12)'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="sentinel-brand-icon" style={{ width: '42px', height: '42px' }}>
              <Shield size={22} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 900, letterSpacing: '0.6px', color: '#ffffff' }}>
                SENTRIX SECURE ACCESS
              </div>
              <div style={{ fontSize: '11px', color: 'var(--sentinel-cyan)', fontWeight: 700 }}>
                SentinelOps AIOps &bull; HttpOnly Session Auth
              </div>
            </div>
          </div>

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="sentinel-btn sentinel-btn-secondary"
              style={{ padding: '6px 10px', fontSize: '11px', gap: '4px' }}
              title="Back to Main Portal"
            >
              <ArrowLeft size={13} />
              <span>Portal</span>
            </button>
          )}
        </div>

        {/* Mode Tabs */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '6px',
            background: '#070b13',
            padding: '4px',
            borderRadius: '10px',
            border: '1px solid rgba(148, 163, 184, 0.14)',
            marginBottom: '20px'
          }}
        >
          <button
            type="button"
            id="sentrix-tab-signin"
            onClick={() => { setMode('signin'); setError(''); setSuccessMsg(''); }}
            style={{
              padding: '9px 12px',
              borderRadius: '7px',
              border: 'none',
              background: mode === 'signin' ? 'linear-gradient(135deg, #06b6d4, #2563eb)' : 'transparent',
              color: mode === 'signin' ? '#ffffff' : '#94a3b8',
              fontSize: '12px',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            id="sentrix-tab-signup"
            onClick={() => { setMode('signup'); setError(''); setSuccessMsg(''); }}
            style={{
              padding: '9px 12px',
              borderRadius: '7px',
              border: 'none',
              background: mode === 'signup' ? 'linear-gradient(135deg, #06b6d4, #2563eb)' : 'transparent',
              color: mode === 'signup' ? '#ffffff' : '#94a3b8',
              fontSize: '12px',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.12)',
              border: '1px solid rgba(239, 68, 68, 0.45)',
              borderRadius: '10px',
              padding: '10px 12px',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#fca5a5'
            }}
          >
            <AlertCircle size={15} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div
            style={{
              background: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.45)',
              borderRadius: '10px',
              padding: '10px 12px',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#6ee7b7'
            }}
          >
            <CheckCircle2 size={15} style={{ flexShrink: 0 }} />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {mode === 'signup' && (
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#cbd5e1', marginBottom: '6px' }}>
                Full Name *
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="sentrix-signup-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '11px 14px 11px 38px',
                    borderRadius: '10px',
                    border: '1px solid rgba(148, 163, 184, 0.22)',
                    background: '#070b13',
                    color: '#f8fafc',
                    fontSize: '13px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
                <User size={15} color="#64748b" style={{ position: 'absolute', left: '13px', top: '13px' }} />
              </div>
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#cbd5e1', marginBottom: '6px' }}>
              Email Address *
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="sentrix-auth-email"
                type="email"
                placeholder="security@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '11px 14px 11px 38px',
                  borderRadius: '10px',
                  border: '1px solid rgba(148, 163, 184, 0.22)',
                  background: '#070b13',
                  color: '#f8fafc',
                  fontSize: '13px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
              <Mail size={15} color="#64748b" style={{ position: 'absolute', left: '13px', top: '13px' }} />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: 700, color: '#cbd5e1' }}>
                {mode === 'forgot' ? 'New Password *' : 'Password *'}
              </label>
              {mode === 'signin' && (
                <button
                  type="button"
                  onClick={() => { setMode('forgot'); setForgotStep(1); setError(''); setSuccessMsg(''); setResetOtp(''); }}
                  style={{ background: 'none', border: 'none', color: '#22d3ee', fontSize: '11px', fontWeight: 700, cursor: 'pointer', padding: 0 }}
                >
                  Forgot password?
                </button>
              )}
            </div>
            {(mode !== 'forgot' || forgotStep === 2) && (
              <div style={{ position: 'relative' }}>
                <input
                  id="sentrix-auth-password"
                  type={showPass ? 'text' : 'password'}
                  placeholder="Enter password (min 6 characters)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  style={{
                    width: '100%',
                    padding: '11px 40px 11px 38px',
                    borderRadius: '10px',
                    border: '1px solid rgba(148, 163, 184, 0.22)',
                    background: '#070b13',
                    color: '#f8fafc',
                    fontSize: '13px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
                <Lock size={15} color="#64748b" style={{ position: 'absolute', left: '13px', top: '13px' }} />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '10px',
                    background: 'transparent',
                    border: 'none',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    padding: '2px'
                  }}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            )}
          </div>

          {mode === 'forgot' && forgotStep === 2 && (
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#cbd5e1', marginBottom: '6px' }}>
                6-Digit Email Recovery Code *
              </label>
              <input
                type="text"
                maxLength={6}
                placeholder="Enter 6-digit code from email"
                value={resetOtp}
                onChange={(e) => setResetOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                required
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  borderRadius: '10px',
                  border: '1px solid rgba(148, 163, 184, 0.22)',
                  background: '#070b13',
                  color: '#f8fafc',
                  fontSize: '14px',
                  letterSpacing: '4px',
                  textAlign: 'center',
                  fontWeight: 800,
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>
          )}

          {(mode === 'signup' || (mode === 'forgot' && forgotStep === 2)) && (
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#cbd5e1', marginBottom: '6px' }}>
                Confirm Password *
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="sentrix-signup-confirm"
                  type={showPass ? 'text' : 'password'}
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                  style={{
                    width: '100%',
                    padding: '11px 14px 11px 38px',
                    borderRadius: '10px',
                    border: '1px solid rgba(148, 163, 184, 0.22)',
                    background: '#070b13',
                    color: '#f8fafc',
                    fontSize: '13px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
                <Lock size={15} color="#64748b" style={{ position: 'absolute', left: '13px', top: '13px' }} />
              </div>
            </div>
          )}

          <button
            id="sentrix-auth-submit"
            type="submit"
            disabled={submitting}
            className="sentinel-btn sentinel-btn-primary"
            style={{
              width: '100%',
              justifyContent: 'center',
              padding: '12px',
              marginTop: '6px',
              fontSize: '13px',
              fontWeight: 800,
              opacity: submitting ? 0.7 : 1
            }}
          >
            <span>
              {submitting
                ? (mode === 'signin' ? 'Verifying Credentials...' : mode === 'signup' ? 'Creating Account...' : 'Processing...')
                : (mode === 'signin' ? 'Sign In to Sentrix Dashboard' : mode === 'signup' ? 'Create Sentrix Account' : (forgotStep === 1 ? 'Send Recovery Code to Email' : 'Verify Code & Reset Password'))}
            </span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div
          style={{
            marginTop: '18px',
            paddingTop: '14px',
            borderTop: '1px solid rgba(148, 163, 184, 0.12)',
            fontSize: '11px',
            color: '#64748b',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <span>🔒 Protected by HttpOnly Cookie Session</span>
          <span>Rate Limited</span>
        </div>
      </div>
    </div>
  );
};
