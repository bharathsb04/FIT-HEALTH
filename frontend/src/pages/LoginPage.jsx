import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useFitness } from '../contexts/FitnessContext';
import { api } from '../services/api';
import {
  Activity, Lock, Mail, ArrowRight, UserCheck,
  KeyRound, Dumbbell, ShieldCheck, Zap, Smartphone,
  ChevronRight, CheckCircle2, X, Wifi, Link, SkipForward,
  UserPlus, User, Key, ArrowLeft, RefreshCw, AlertCircle,
  Globe, Check
} from 'lucide-react';
import { OtpPinInput } from '../components/OtpPinInput';
import { PasswordToggleButton } from '../components/PasswordToggleButton';

const COUNTRY_CODES = [
  { code: '+91', label: '🇮🇳 +91 (India)' },
  { code: '+1', label: '🇺🇸 / 🇨🇦 +1 (USA/Canada)' },
  { code: '+44', label: '🇬🇧 +44 (UK)' },
  { code: '+61', label: '🇦🇺 +61 (Australia)' },
  { code: '+971', label: '🇦🇪 +971 (UAE)' },
  { code: '+65', label: '🇸🇬 +65 (Singapore)' },
  { code: '+49', label: '🇩🇪 +49 (Germany)' },
  { code: '+33', label: '🇫🇷 +33 (France)' },
  { code: '+81', label: '🇯🇵 +81 (Japan)' },
  { code: '+82', label: '🇰🇷 +82 (South Korea)' },
  { code: '+60', label: '🇲🇾 +60 (Malaysia)' },
  { code: '+966', label: '🇸🇦 +966 (Saudi Arabia)' }
];

/* Popular mobile fitness apps shown on the optional connect step */
const QUICK_APPS = [
  { key: 'samsung-health', name: 'Samsung Health', brand: 'Samsung', category: 'Samsung', icon: '🏃', color: '#1428A0', gradient: 'linear-gradient(135deg,#1428A0,#0e7bc8)', note: 'Galaxy Watch / Galaxy Fit / Galaxy Ring' },
  { key: 'galaxy-watch', name: 'Galaxy Watch App', brand: 'Samsung', category: 'Samsung', icon: '⌚', color: '#1428A0', gradient: 'linear-gradient(135deg,#232f3e,#1428A0)', note: 'Galaxy Watch 7 / Ultra / 6' },
  { key: 'google-fit', name: 'Google Fit', brand: 'Google', category: 'Android', icon: '❤️', color: '#4285F4', gradient: 'linear-gradient(135deg,#4285F4,#34A853)', note: 'Pixel Watch / Wear OS devices' },
  { key: 'fitbit', name: 'Fitbit', brand: 'Fitbit / Google', category: 'Android', icon: '📿', color: '#00B0B9', gradient: 'linear-gradient(135deg,#00B0B9,#0088a3)', note: 'Fitbit Sense / Charge 6 / Inspire' },
  { key: 'garmin-connect', name: 'Garmin Connect', brand: 'Garmin', category: 'Multi', icon: '🗺️', color: '#007DC5', gradient: 'linear-gradient(135deg,#007DC5,#00568a)', note: 'Fenix / Forerunner / Venu / Epix' },
  { key: 'huawei-health', name: 'Huawei Health', brand: 'Huawei', category: 'Huawei', icon: '📱', color: '#CF0A2C', gradient: 'linear-gradient(135deg,#CF0A2C,#a50822)', note: 'Watch GT 4 / Band 9 / Honor' },
  { key: 'mi-fitness', name: 'Xiaomi Mi Fitness', brand: 'Xiaomi', category: 'Xiaomi', icon: '🔴', color: '#FF6900', gradient: 'linear-gradient(135deg,#FF6900,#c85200)', note: 'Mi Band 9 / Redmi Watch 5' },
  { key: 'oppo-health', name: 'OPPO / HeyTap Health', brand: 'OPPO / OnePlus', category: 'OPPO', icon: '🟢', color: '#1D8348', gradient: 'linear-gradient(135deg,#1D8348,#117a65)', note: 'OPPO Watch 4 / OnePlus Watch 2' },
  { key: 'apple-health', name: 'Apple Health', brand: 'Apple', category: 'iOS', icon: '🍎', color: '#FF2D55', gradient: 'linear-gradient(135deg,#FF2D55,#c71e41)', note: 'Apple Watch Ultra / Series 10' },
  { key: 'whoop', name: 'WHOOP', brand: 'WHOOP', category: 'Multi', icon: '💪', color: '#00D4AA', gradient: 'linear-gradient(135deg,#00D4AA,#00a882)', note: 'WHOOP 4.0 / WHOOP MG' },
  { key: 'polar-flow', name: 'Polar Flow', brand: 'Polar', category: 'Multi', icon: '🧲', color: '#D0021B', gradient: 'linear-gradient(135deg,#D0021B,#a00016)', note: 'Vantage V3 / Grit X2 Pro' },
  { key: 'strava', name: 'Strava', brand: 'Strava', category: 'Multi', icon: '🏅', color: '#FC4C02', gradient: 'linear-gradient(135deg,#FC4C02,#c93b00)', note: 'GPS Running, Cycling & Hiking' },
];

export const LoginPage = ({
  onSwitchToRegister,
  onSwitchToForgot,
  onSwitchToSplash,
  onBackToLanding,
  initialRole = 'member',
  isModal = false,
  onClose
}) => {
  const { login, loginWithOTP, register, registerAdmin } = useAuth();
  const { showToast, setActiveTab } = useFitness();

  /* ─── Step 1: Credentials state ─── */
  const [role, setRole] = useState(initialRole || 'member');

  useEffect(() => {
    if (initialRole) {
      setRole(initialRole);
    }
  }, [initialRole]);

  // Main Portal Mode: 'signin' | 'signup'
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'signup'

  /* ─── Sign Up State ─── */
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupCountryCode, setSignupCountryCode] = useState('+91');
  const [signupMobile, setSignupMobile] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [showSignupPass, setShowSignupPass] = useState(false);
  const [showSignupConfirmPass, setShowSignupConfirmPass] = useState(false);

  // Email OTP state (Mobile OTP authentication removed)
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [emailOtpCode, setEmailOtpCode] = useState('');
  const [emailVerified, setEmailVerified] = useState(false);
  const [sendingEmailOtp, setSendingEmailOtp] = useState(false);
  const [verifyingEmailOtp, setVerifyingEmailOtp] = useState(false);
  const [emailCooldown, setEmailCooldown] = useState(0);
  const [emailStatus, setEmailStatus] = useState({ state: 'idle', message: '' });

  const [signupSubmitting, setSignupSubmitting] = useState(false);

  // Cooldown timers
  const [loginEmailCooldown, setLoginEmailCooldown] = useState(0);
  const [loginEmailStatus, setLoginEmailStatus] = useState({ state: 'idle', message: '' });

  useEffect(() => {
    if (emailCooldown > 0) {
      const timer = setTimeout(() => setEmailCooldown(c => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [emailCooldown]);

  useEffect(() => {
    if (loginEmailCooldown > 0) {
      const timer = setTimeout(() => setLoginEmailCooldown(c => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [loginEmailCooldown]);

  /* ─── Login State ─── */
  const [authMethod, setAuthMethod] = useState('password'); // 'password' | 'email_otp'
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);

  // Email OTP Login
  const [loginEmail, setLoginEmail] = useState('');
  const [emailLoginOtpSent, setEmailLoginOtpSent] = useState(false);
  const [emailLoginOtpCode, setEmailLoginOtpCode] = useState('');
  const [sendingEmailLoginOtp, setSendingEmailLoginOtp] = useState(false);

  const [destinationTab, setDestinationTab] = useState('nutrition');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  /* ─── Sign Up Handlers ─── */
  const getFullSignupPhone = () => {
    const raw = signupMobile.trim();
    if (!raw) return '';
    if (raw.startsWith('+')) return raw.replace(/[\s\-]/g, '');
    const cleanDigits = raw.replace(/\D/g, '');
    return `${signupCountryCode}${cleanDigits}`;
  };

  const handleSendEmailOTP = async () => {
    const cleanEmail = signupEmail.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      const msg = 'Please provide a valid email address first.';
      setError(msg);
      setEmailStatus({ state: 'failed', message: msg });
      return;
    }
    setSendingEmailOtp(true);
    setError('');
    setEmailVerified(false);
    setEmailStatus({ state: 'sending', message: 'Sending verification code...' });
    try {
      const res = await api.sendEmailOTP(cleanEmail, 'registration', role);
      setEmailOtpSent(true);
      setEmailOtpCode('');
      setEmailCooldown(res?.cooldownSeconds || 60);
      const okMsg = res?.message || `Code sent successfully to ${cleanEmail}. Check your email inbox.`;
      setEmailStatus({ state: 'sent', message: okMsg });
      showToast(okMsg, 'success');
    } catch (err) {
      const failMsg = err.message || 'Email delivery failed. Please check your email address and try again.';
      setEmailOtpSent(false);
      setEmailVerified(false);
      setEmailStatus({ state: 'failed', message: failMsg });
      setError(failMsg);
      showToast(failMsg, 'error');
    } finally {
      setSendingEmailOtp(false);
    }
  };

  const handleVerifyEmailOTP = async () => {
    const cleanEmail = signupEmail.trim();
    const code = emailOtpCode.trim();
    if (!code || code.length !== 6) {
      const msg = 'Please enter the 6-digit verification code sent to your email.';
      setError(msg);
      setEmailStatus({ state: 'error', message: msg });
      return;
    }
    setVerifyingEmailOtp(true);
    setError('');
    setEmailStatus({ state: 'verifying', message: 'Verifying 6-digit code...' });
    try {
      const res = await api.verifyEmailOTP(cleanEmail, code, 'registration', role);
      if (res.success && res.verified) {
        setEmailVerified(true);
        setEmailStatus({ state: 'verified', message: 'Email verified successfully!' });
        showToast('✓ Email verified successfully!', 'success');
      } else {
        const errMsg = res.message || 'Verification code incorrect.';
        setEmailVerified(false);
        setEmailStatus({ state: 'error', message: errMsg });
        setError(errMsg);
      }
    } catch (err) {
      const errMsg = err.message || 'Verification code incorrect or expired.';
      setEmailVerified(false);
      setEmailStatus({ state: 'error', message: errMsg });
      setError(errMsg);
    } finally {
      setVerifyingEmailOtp(false);
    }
  };

  const handleCompleteSignup = async (e) => {
    if (e) e.preventDefault();
    const name = signupName.trim();
    const cleanEmail = signupEmail.trim();
    const fullPhone = getFullSignupPhone();

    if (!name) {
      setError('Please provide your full name.');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!fullPhone || signupMobile.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid mobile phone number.');
      return;
    }
    if (!signupPassword || signupPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (signupPassword !== signupConfirmPassword) {
      setError('Passwords do not match. Please ensure both password fields match.');
      return;
    }

    setSignupSubmitting(true);
    setError('');

    try {
      let isEmailDone = emailVerified;
      if (!isEmailDone) {
        if (emailOtpCode.trim().length !== 6) {
          throw new Error('Please verify your email address with the 6-digit code sent to your inbox first.');
        }
        const vEmail = await api.verifyEmailOTP(cleanEmail, emailOtpCode.trim(), 'registration', role);
        if (!vEmail.success || !vEmail.verified) {
          throw new Error(vEmail.message || 'Verification code incorrect or expired.');
        }
        isEmailDone = true;
        setEmailVerified(true);
        setEmailStatus({ state: 'verified', message: 'Email verified successfully!' });
      }

      if (!isEmailDone) {
        throw new Error('Your email address has not been verified yet.');
      }

      const payload = {
        name,
        fullName: name,
        email: cleanEmail,
        mobileNumber: fullPhone,
        phone: fullPhone,
        password: signupPassword,
        confirmPassword: signupConfirmPassword,
        emailOtp: emailOtpCode.trim(),
        role,
        age: 24,
        gender: 'Male',
        height: 175,
        weight: 75,
        targetWeight: 80,
        primaryGoal: 'General fitness',
        fitnessLevel: 'Intermediate',
        dietaryPreference: 'High Protein',
        workoutExperience: '1-2 Years'
      };

      let res;
      if (role === 'admin') {
        res = await registerAdmin(payload);
      } else {
        res = await register(payload);
      }

      showToast(`🎉 Welcome to Fit Health, ${name}! Your ${role === 'admin' ? 'Admin' : 'Member'} account has been verified and created.`, 'success');
      if (role === 'admin') {
        setActiveTab('admin');
      } else {
        setStep(2); // Show optional wearable app connect step
      }
      if (onClose) onClose();
    } catch (err) {
      setError(err.message || 'Failed to complete registration.');
    } finally {
      setSignupSubmitting(false);
    }
  };

  /* ─── Login Handlers ─── */
  const handlePasswordLogin = async (e) => {
    if (e) e.preventDefault();
    const id = loginIdentifier.trim();
    if (!id || !password) {
      setError('Please provide your registered Email or Mobile Number and Password.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await login(id, password, role);
      if (role === 'admin' && res?.user?.role !== 'admin') {
        throw new Error('Security Alert: Access denied. Member credentials cannot be used to log in to the Admin Portal. Please switch to the Member Login tab.');
      }
      setLoggedInUser(res?.user || { email: id });
      const isAdmin = res?.user?.role === 'admin';
      if (isAdmin) {
        setActiveTab('admin');
        showToast('Gym Administrator authenticated! Welcome to Admin Console.', 'success');
      } else {
        setStep(2);
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendEmailLoginOTP = async () => {
    const clean = loginEmail.trim();
    if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      const msg = 'Please provide a valid registered email address.';
      setError(msg);
      setLoginEmailStatus({ state: 'failed', message: msg });
      return;
    }
    setSendingEmailLoginOtp(true);
    setError('');
    setLoginEmailStatus({ state: 'sending', message: 'Sending login verification code...' });
    try {
      const res = await api.sendEmailOTP(clean, 'login', role);
      setEmailLoginOtpSent(true);
      setEmailLoginOtpCode('');
      setLoginEmailCooldown(res?.cooldownSeconds || 60);
      const okMsg = res?.message || `Code sent successfully to ${clean}. Please check your email inbox.`;
      setLoginEmailStatus({ state: 'sent', message: okMsg });
      showToast(okMsg, 'success');
    } catch (err) {
      const failMsg = err.message || 'Email delivery failed. Unable to send login OTP.';
      setEmailLoginOtpSent(false);
      setLoginEmailStatus({ state: 'failed', message: failMsg });
      setError(failMsg);
    } finally {
      setSendingEmailLoginOtp(false);
    }
  };

  const handleEmailOTPLogin = async (e) => {
    if (e) e.preventDefault();
    const clean = loginEmail.trim();
    const code = emailLoginOtpCode.trim();
    if (!clean || code.length !== 6) {
      setError('Please enter your email and the 6-digit code.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await loginWithOTP(clean, code, role);
      if (role === 'admin' && res?.user?.role !== 'admin') {
        throw new Error('Security Alert: Access denied. Member credentials cannot be used to log in to the Admin Portal. Please switch to the Member Login tab.');
      }
      setLoggedInUser(res?.user || { email: clean });
      if (role === 'admin') {
        setActiveTab('admin');
        showToast('Administrator authenticated via Email Code!', 'success');
      } else {
        setStep(2);
      }
    } catch (err) {
      setError(err.message || 'Email authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const resetOtpUiState = () => {
    setEmailOtpSent(false);
    setEmailOtpCode('');
    setEmailVerified(false);
    setEmailCooldown(0);
    setEmailStatus({ state: 'idle', message: '' });
    setEmailLoginOtpSent(false);
    setEmailLoginOtpCode('');
    setLoginEmailCooldown(0);
    setLoginEmailStatus({ state: 'idle', message: '' });
  };

  const handleSelectRole = (selectedRole) => {
    setRole(selectedRole);
    setError('');
    resetOtpUiState();
    if (selectedRole === 'admin') {
      showToast('Switched to Gym Admin portal', 'info');
    } else {
      showToast('Switched to Gym Member portal', 'info');
    }
  };

  /* ─── Step 2: App connect state ─── */
  const [step, setStep] = useState(1); // 1 = creds, 2 = connect app
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);
  const [connecting, setConnecting] = useState(false);
  const [connected, setConnected] = useState(false);

  /* ──────────────────────────────────────────────────────────
     Step 2 → connect selected app then enter app
     ────────────────────────────────────────────────────────── */
  const handleConnectAndEnter = async () => {
    if (!selectedApp) return;
    setConnecting(true);
    try {
      await api.syncWearable(selectedApp.name, 'connect');
      setConnected(true);
      showToast(`✅ ${selectedApp.name} connected successfully! Health stats will sync automatically.`, 'success');
      setTimeout(() => {
        if (destinationTab && destinationTab !== 'dashboard') {
          setActiveTab(destinationTab);
        } else {
          showToast('Welcome back! Fit Health Dashboard loaded.', 'success');
        }
      }, 1000);
    } catch {
      showToast('Connection attempt completed. You can adjust this anytime in Vitals.', 'info');
      enterApp();
    } finally {
      setConnecting(false);
    }
  };

  /* Skip — enter without connecting */
  const enterApp = () => {
    showToast('Welcome back! You can connect your fitness app anytime from Vitals & Biometrics.', 'info');
    if (destinationTab && destinationTab !== 'dashboard') {
      setActiveTab(destinationTab);
    }
  };

  /* ══════════════════════════════════════════════════════════
     RENDER — STEP 2: Optional Mobile App Connection
     ══════════════════════════════════════════════════════════ */
  if (step === 2) {
    return (
      <div style={{
        minHeight: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: '0',
        overflow: 'hidden'
      }}>
        {/* ── Gradient Header ── */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(16,185,129,0.18) 0%, rgba(6,182,212,0.12) 100%)',
          borderBottom: '1px solid var(--border-color)',
          padding: '24px 20px 18px',
          textAlign: 'center',
          position: 'relative'
        }}>
          {/* Step Indicator */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            marginBottom: '14px'
          }}>
            <div style={{ width: '28px', height: '6px', borderRadius: '3px', background: 'var(--primary)' }} />
            <div style={{ width: '28px', height: '6px', borderRadius: '3px', background: 'var(--primary)' }} />
          </div>

          {/* Phone & Smartwatch icon */}
          <div style={{
            width: '64px', height: '64px', borderRadius: '20px',
            background: 'linear-gradient(135deg, var(--primary), var(--cyan))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 12px',
            boxShadow: '0 8px 26px rgba(16,185,129,0.35)',
            position: 'relative'
          }}>
            <Smartphone size={30} color="#0b0f19" strokeWidth={2.5} />
            <div style={{
              position: 'absolute', inset: '-6px', borderRadius: '26px',
              border: '2px solid rgba(16,185,129,0.35)',
              animation: 'pulse 2s ease-in-out infinite'
            }} />
          </div>

          <h2 style={{ fontSize: '20px', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 6px' }}>
            Connect Mobile Fitness App
          </h2>

          {/* NOT MANDATORY / OPTIONAL BADGE */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: 'rgba(245, 158, 11, 0.14)',
            border: '1px solid rgba(245, 158, 11, 0.35)',
            borderRadius: '99px',
            padding: '4px 12px',
            marginBottom: '6px'
          }}>
            <span style={{ fontSize: '12px' }}>⚡</span>
            <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--amber)', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
              Optional &bull; Not Mandatory
            </span>
          </div>

          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4, margin: '6px 0 0' }}>
            Sync live heart rate, steps, calories & workout stats from your mobile phone or smartwatch.
          </p>
        </div>

        {/* ── App Dropdown Selection & Grid ── */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 10px' }}>

          {/* Quick Dropdown Select */}
          <div style={{ marginBottom: '14px' }}>
            <label style={{
              fontSize: '11px', fontWeight: 800, textTransform: 'uppercase',
              letterSpacing: '0.5px', color: 'var(--text-muted)', display: 'block', marginBottom: '6px'
            }}>
              Choose from dropdown list:
            </label>
            <select
              value={selectedApp ? selectedApp.key : ''}
              onChange={(e) => {
                const found = QUICK_APPS.find(a => a.key === e.target.value);
                setSelectedApp(found || null);
              }}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '12px',
                border: selectedApp ? `2px solid ${selectedApp.color}` : '1px solid var(--border-color)',
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                fontSize: '13px',
                fontWeight: 700,
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="">-- Select Mobile Fitness App (or Skip) --</option>
              <optgroup label="Samsung & Wearables">
                <option value="samsung-health">🏃 Samsung Health (Galaxy Watch / Galaxy Fit)</option>
                <option value="galaxy-watch">⌚ Galaxy Watch App (Watch 7 / Ultra / 6)</option>
              </optgroup>
              <optgroup label="Google & Android">
                <option value="google-fit">❤️ Google Fit (Pixel Watch / Wear OS)</option>
                <option value="fitbit">📿 Fitbit (Sense / Charge 6 / Inspire)</option>
              </optgroup>
              <optgroup label="Garmin & Multi-platform">
                <option value="garmin-connect">🗺️ Garmin Connect (Fenix / Forerunner / Venu)</option>
                <option value="whoop">💪 WHOOP (WHOOP 4.0 / MG)</option>
                <option value="polar-flow">🧲 Polar Flow (Vantage V3 / Grit X2)</option>
                <option value="strava">🏅 Strava (GPS Runs & Rides)</option>
              </optgroup>
              <optgroup label="Xiaomi, Huawei, OPPO & Apple">
                <option value="mi-fitness">🔴 Xiaomi Mi Fitness (Mi Band 9 / Redmi)</option>
                <option value="huawei-health">📱 Huawei Health (Watch GT 4 / Band 9)</option>
                <option value="oppo-health">🟢 OPPO / HeyTap Health (OnePlus / OPPO)</option>
                <option value="apple-health">🍎 Apple Health (Apple Watch / iPhone)</option>
              </optgroup>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '14px 0 10px' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
            <span style={{ fontSize: '10px', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Or Tap an App to Connect
            </span>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {QUICK_APPS.map(app => {
              const isSelected = selectedApp?.key === app.key;
              return (
                <button
                  key={app.key}
                  onClick={() => setSelectedApp(isSelected ? null : app)}
                  disabled={connecting || connected}
                  style={{
                    width: '100%',
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '10px 12px',
                    borderRadius: '12px',
                    border: isSelected
                      ? `2px solid ${app.color}`
                      : '1px solid var(--border-color)',
                    background: isSelected
                      ? `${app.color}18`
                      : 'var(--bg-surface)',
                    cursor: connecting || connected ? 'default' : 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.16s ease',
                    transform: isSelected ? 'scale(1.01)' : 'scale(1)'
                  }}
                >
                  {/* App Icon */}
                  <div style={{
                    width: '38px', height: '38px', borderRadius: '10px',
                    background: app.gradient, flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '18px'
                  }}>
                    {app.icon}
                  </div>

                  {/* App Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: '13px', color: 'var(--text-primary)' }}>
                      {app.name}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {app.brand} &bull; {app.note}
                    </div>
                  </div>

                  {/* Radio / Check Indicator */}
                  {connected && isSelected ? (
                    <CheckCircle2 size={20} color="#10b981" style={{ flexShrink: 0 }} />
                  ) : isSelected ? (
                    <div style={{
                      width: '20px', height: '20px', borderRadius: '50%',
                      background: app.color,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <CheckCircle2 size={13} color="#fff" />
                    </div>
                  ) : (
                    <div style={{
                      width: '18px', height: '18px', borderRadius: '50%',
                      border: '2px solid var(--border-color)',
                      flexShrink: 0
                    }} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Action Buttons ── */}
        <div style={{
          padding: '14px 16px 24px',
          borderTop: '1px solid var(--border-color)',
          background: 'var(--bg-primary)',
          display: 'flex', flexDirection: 'column', gap: '8px'
        }}>
          {/* Connect button (shown when an app is selected) */}
          {selectedApp && !connected && (
            <button
              onClick={handleConnectAndEnter}
              disabled={connecting}
              className="btn btn-primary btn-full"
              style={{ height: '48px', fontSize: '14px', fontWeight: 800, gap: '8px', borderRadius: '12px' }}
            >
              {connecting ? (
                <>
                  <div style={{
                    width: '16px', height: '16px', borderRadius: '50%',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: '#fff',
                    animation: 'spin 0.8s linear infinite'
                  }} />
                  Connecting to {selectedApp.name}...
                </>
              ) : (
                <>
                  <span>{selectedApp.icon}</span>
                  Connect {selectedApp.name} & Continue
                  <ChevronRight size={18} />
                </>
              )}
            </button>
          )}

          {/* Skip button — explicit non-mandatory escape */}
          {!connected && (
            <button
              onClick={enterApp}
              disabled={connecting}
              style={{
                width: '100%', height: '44px',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                background: selectedApp ? 'transparent' : 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
                color: selectedApp ? 'var(--text-muted)' : 'var(--text-primary)',
                fontSize: '13px', fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                cursor: connecting ? 'default' : 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <SkipForward size={15} />
              <span>Skip for Now (Connect Later from Vitals)</span>
            </button>
          )}

          <div style={{
            textAlign: 'center', fontSize: '11px',
            color: 'var(--text-muted)', fontWeight: 600, marginTop: '2px'
          }}>
            🔒 This step is purely optional &bull; No credentials stored without permission
          </div>
        </div>
      </div>
    );
  }

  /* ══════════════════════════════════════════════════════════
     RENDER — STEP 1: Credentials Form (original)
     ══════════════════════════════════════════════════════════ */
  return (
    <div style={isModal ? {
      padding: '36px 24px',
      minHeight: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    } : {
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px 16px',
      background: 'var(--bg-primary)'
    }}>
      <div style={isModal ? {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flex: 1
      } : {
        width: '100%',
        maxWidth: '440px',
        background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.96) 0%, rgba(11, 15, 25, 0.98) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '20px',
        padding: '28px 24px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}>
      <div>
        {/* Top Navigation / Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          {isModal && onClose ? (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
              <span className="badge badge-primary" style={{ fontSize: '10px', letterSpacing: '0.5px' }}>
                {role === 'admin' ? '🛡️ ADMIN PORTAL LOGIN' : '🏋️ MEMBER LOGIN'}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="icon-btn"
                style={{ width: '32px', height: '32px', borderRadius: '8px' }}
                title="Close Login Modal"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <>
              {onBackToLanding && (
                <button
                  type="button"
                  onClick={onBackToLanding}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    fontSize: '12px',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer'
                  }}
                >
                  ← Home
                </button>
              )}
              {onSwitchToSplash && (
                <button
                  type="button"
                  onClick={onSwitchToSplash}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--primary)',
                    fontSize: '12px',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    cursor: 'pointer'
                  }}
                >
                  <Zap size={14} /> Quick 3-Feature Screen
                </button>
              )}
            </>
          )}
        </div>

        {/* Step indicator */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          marginBottom: '18px'
        }}>
          <div style={{ width: '28px', height: '6px', borderRadius: '3px', background: 'var(--primary)' }} />
          <div style={{ width: '28px', height: '6px', borderRadius: '3px', background: 'var(--border-color)' }} />
        </div>

        {/* Header Branding */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '20px',
            background: role === 'admin'
              ? 'linear-gradient(135deg, var(--amber), #d97706)'
              : 'linear-gradient(135deg, var(--primary), var(--cyan))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
            boxShadow: role === 'admin'
              ? '0 8px 24px rgba(245, 158, 11, 0.35)'
              : '0 8px 24px rgba(16, 185, 129, 0.3)',
            transition: 'all 0.3s ease'
          }}>
            {role === 'admin' ? (
              <ShieldCheck size={34} color="#0b0f19" strokeWidth={2.5} />
            ) : (
              <Activity size={34} color="#0b0f19" strokeWidth={2.5} />
            )}
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: 800 }}>
            {role === 'admin' ? 'Gym Admin Console' : 'Welcome Back'}
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {role === 'admin'
              ? 'Manage memberships, check-ins, roster & gym operations'
              : 'Log in to continue your fitness, workout & health regimen'}
          </p>
        </div>

        {/* Unified 3-Portal Switcher: Member Login | Admin Portal | Create User */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px',
          background: 'var(--bg-surface)', padding: '4px',
          borderRadius: '12px', marginBottom: '16px'
        }}>
          <button
            type="button"
            onClick={() => handleSelectRole('member')}
            style={{
              padding: '10px 4px', borderRadius: '9px', border: 'none',
              background: role === 'member' ? 'linear-gradient(135deg, var(--primary), #059669)' : 'transparent',
              color: role === 'member' ? '#0b0f19' : 'var(--text-secondary)',
              fontWeight: 800, fontSize: '11px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px',
              transition: 'all 0.2s'
            }}
          >
            <Dumbbell size={14} />
            <span>Member Login</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectRole('admin')}
            style={{
              padding: '10px 4px', borderRadius: '9px', border: 'none',
              background: role === 'admin' ? 'linear-gradient(135deg, var(--amber), #d97706)' : 'transparent',
              color: role === 'admin' ? '#0b0f19' : 'var(--text-secondary)',
              fontWeight: 800, fontSize: '11px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px',
              transition: 'all 0.2s'
            }}
          >
            <ShieldCheck size={14} />
            <span>Admin Portal</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setAuthMode('signup');
              setError('');
            }}
            style={{
              padding: '10px 4px', borderRadius: '9px',
              border: authMode === 'signup' ? '1px solid var(--primary)' : '1px dashed rgba(34, 197, 94, 0.4)',
              background: authMode === 'signup' ? 'rgba(34, 197, 94, 0.16)' : 'rgba(34, 197, 94, 0.05)',
              color: 'var(--primary)',
              fontWeight: 800, fontSize: '11px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px',
              transition: 'all 0.2s'
            }}
            title="Create a new user / member account"
          >
            <UserPlus size={14} />
            <span>Create User</span>
          </button>
        </div>

        {/* Universal Mode Switcher: Sign In vs Sign Up */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px',
          background: 'var(--bg-surface)', padding: '4px',
          borderRadius: '12px', marginBottom: '16px',
          border: '1px solid var(--border-color)'
        }}>
          <button
            type="button"
            onClick={() => { setAuthMode('signin'); setError(''); }}
            style={{
              padding: '9px 8px', borderRadius: '8px', border: 'none',
              background: authMode === 'signin'
                ? (role === 'admin' ? 'linear-gradient(135deg, var(--amber), #d97706)' : 'linear-gradient(135deg, var(--primary), #059669)')
                : 'transparent',
              color: authMode === 'signin' ? '#0b0f19' : 'var(--text-secondary)',
              fontWeight: 800, fontSize: '12px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              transition: 'all 0.2s'
            }}
          >
            <Lock size={13} />
            <span>Login</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode('signup');
              setError('');
              const candidate = (loginIdentifier || email || '').trim();
              if (candidate.includes('@') && !signupEmail) {
                setSignupEmail(candidate);
                setSignupPassword(password || '');
                const prefix = candidate.split('@')[0].replace(/[._0-9]/g, ' ').trim();
                setSignupName(prefix ? prefix.charAt(0).toUpperCase() + prefix.slice(1) : 'Athlete');
              }
            }}
            style={{
              padding: '9px 8px', borderRadius: '8px', border: 'none',
              background: authMode === 'signup'
                ? (role === 'admin' ? 'linear-gradient(135deg, var(--amber), #d97706)' : 'linear-gradient(135deg, var(--primary), #059669)')
                : 'transparent',
              color: authMode === 'signup' ? '#0b0f19' : 'var(--text-secondary)',
              fontWeight: 800, fontSize: '12px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              transition: 'all 0.2s'
            }}
          >
            <UserPlus size={13} />
            <span>Sign Up</span>
          </button>
        </div>

        {authMode === 'signup' ? (
          /* ─── Fit Health Dual-Verified Sign Up (Email Address + Mobile Number) ─── */
          <div>
            <div style={{
              background: role === 'admin'
                ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.14) 0%, rgba(217, 119, 6, 0.08) 100%)'
                : 'linear-gradient(135deg, rgba(16, 185, 129, 0.14) 0%, rgba(5, 150, 105, 0.08) 100%)',
              border: role === 'admin' ? '1px solid rgba(245, 158, 11, 0.35)' : '1px solid rgba(16, 185, 129, 0.35)',
              borderRadius: '12px',
              padding: '12px 14px',
              marginBottom: '16px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {role === 'admin' ? <ShieldCheck size={16} color="var(--amber)" /> : <UserCheck size={16} color="var(--primary)" />}
                <span style={{ fontSize: '13px', fontWeight: 800, color: role === 'admin' ? 'var(--amber)' : 'var(--primary)' }}>
                  {role === 'admin' ? '🛡️ Admin Account Registration' : '🏋️ Member Account Registration'}
                </span>
              </div>
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)', margin: '4px 0 0', lineHeight: 1.4 }}>
                {role === 'admin'
                  ? 'Verify your authorized administrator email address with a 6-digit code to register.'
                  : 'Verify your email address with a 6-digit code to create your Fit Health Member account.'}
              </p>
            </div>

            {error && (
              <div className="card" style={{ padding: '12px', background: 'var(--rose-subtle)', borderColor: 'var(--rose)', color: 'var(--rose)', fontSize: '13px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <AlertCircle size={15} />
                  <span>{error}</span>
                </div>
              </div>
            )}

            <form onSubmit={handleCompleteSignup}>
              {/* 1. Full Name */}
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Bharath S"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    style={{ paddingLeft: '40px' }}
                    required
                  />
                  <User size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '14px' }} />
                </div>
              </div>

              {/* 2. Email Address & Verification */}
              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label className="form-label" style={{ margin: 0 }}>Email Address *</label>
                  {emailVerified ? (
                    <span style={{ fontSize: '11px', color: 'var(--primary)', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                      <CheckCircle2 size={13} /> Verified
                    </span>
                  ) : null}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <input
                      type="email"
                      className="form-input"
                      placeholder={role === 'admin' ? 'Enter authorized admin email' : 'Enter your email address'}
                      value={signupEmail}
                      onChange={(e) => {
                        setSignupEmail(e.target.value);
                        setEmailVerified(false);
                        setEmailOtpSent(false);
                        setEmailOtpCode('');
                        setEmailCooldown(0);
                        setEmailStatus({ state: 'idle', message: '' });
                        setError('');
                      }}
                      style={{ paddingLeft: '40px' }}
                      required
                    />
                    <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '14px' }} />
                  </div>
                  {!emailVerified && (
                    <button
                      type="button"
                      onClick={handleSendEmailOTP}
                      disabled={sendingEmailOtp || emailCooldown > 0}
                      className="btn btn-secondary"
                      style={{ height: '44px', whiteSpace: 'nowrap', fontSize: '11px', fontWeight: 800, padding: '0 12px' }}
                    >
                      {sendingEmailOtp ? 'Sending...' : emailCooldown > 0 ? `Resend (${emailCooldown}s)` : emailOtpSent ? 'Resend' : 'Send OTP'}
                    </button>
                  )}
                </div>

                {/* Explicit Email Verification Status Banner */}
                {emailStatus.state !== 'idle' && (
                  <div
                    style={{
                      marginTop: '8px',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      background:
                        emailStatus.state === 'verified'
                          ? 'rgba(16, 185, 129, 0.14)'
                          : emailStatus.state === 'sent'
                            ? 'rgba(6, 182, 212, 0.12)'
                            : emailStatus.state === 'sending' || emailStatus.state === 'verifying'
                              ? 'rgba(245, 158, 11, 0.12)'
                              : 'rgba(239, 68, 68, 0.12)',
                      border: `1px solid ${
                        emailStatus.state === 'verified'
                          ? 'rgba(16, 185, 129, 0.4)'
                          : emailStatus.state === 'sent'
                            ? 'rgba(6, 182, 212, 0.4)'
                            : emailStatus.state === 'sending' || emailStatus.state === 'verifying'
                              ? 'rgba(245, 158, 11, 0.4)'
                              : 'rgba(239, 68, 68, 0.4)'
                      }`,
                      color:
                        emailStatus.state === 'verified'
                          ? 'var(--primary)'
                          : emailStatus.state === 'sent'
                            ? 'var(--cyan)'
                            : emailStatus.state === 'sending' || emailStatus.state === 'verifying'
                              ? 'var(--amber)'
                              : 'var(--rose)'
                    }}
                  >
                    {emailStatus.state === 'verified' ? <CheckCircle2 size={14} /> : <Mail size={14} />}
                    <span>{emailStatus.message}</span>
                  </div>
                )}

                {/* Email OTP Input Box (Shown ONLY after backend confirms code sent) */}
                {emailOtpSent && !emailVerified && (
                  <div style={{ marginTop: '8px', padding: '10px', background: 'var(--bg-surface)', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontSize: '11px', color: 'var(--cyan)', fontWeight: 700 }}>
                        Enter 6-Digit Verification Code ({signupEmail}):
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setEmailOtpSent(false);
                          setEmailOtpCode('');
                          setEmailVerified(false);
                          setEmailCooldown(0);
                          setEmailStatus({ state: 'idle', message: '' });
                          setError('');
                        }}
                        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '11px', cursor: 'pointer', textDecoration: 'underline' }}
                      >
                        Change Email
                      </button>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input
                        type="text"
                        maxLength={6}
                        className="form-input"
                        placeholder="6-digit verification code"
                        value={emailOtpCode}
                        onChange={(e) => setEmailOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        style={{ textAlign: 'center', letterSpacing: '4px', fontWeight: 800 }}
                      />
                      <button
                        type="button"
                        onClick={handleVerifyEmailOTP}
                        disabled={verifyingEmailOtp || emailOtpCode.length !== 6}
                        className="btn btn-primary"
                        style={{ height: '44px', padding: '0 14px', fontSize: '11px', fontWeight: 800, whiteSpace: 'nowrap' }}
                      >
                        {verifyingEmailOtp ? 'Verifying...' : 'Verify Email'}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Mobile Number (No SMS OTP required) */}
              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label className="form-label" style={{ margin: 0 }}>Mobile Number (with country code) *</label>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <select
                    className="form-input"
                    value={signupCountryCode}
                    onChange={(e) => setSignupCountryCode(e.target.value)}
                    style={{ width: '110px', padding: '0 8px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                  >
                    {COUNTRY_CODES.map(c => (
                      <option key={c.code} value={c.code}>{c.label}</option>
                    ))}
                  </select>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="e.g. 9876543210"
                      value={signupMobile}
                      onChange={(e) => setSignupMobile(e.target.value)}
                      style={{ paddingLeft: '38px' }}
                      required
                    />
                    <Smartphone size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
                  </div>
                </div>
              </div>

              {/* 4. Password */}
              <div className="form-group">
                <label className="form-label">Password * (min 6 characters)</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showSignupPass ? 'text' : 'password'}
                    className="form-input"
                    placeholder="Create a secure password"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    style={{ paddingLeft: '40px', paddingRight: '44px' }}
                    required
                    minLength={6}
                  />
                  <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                  <PasswordToggleButton visible={showSignupPass} onToggle={() => setShowSignupPass((v) => !v)} />
                </div>
              </div>

              {/* 5. Confirm Password */}
              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label className="form-label" style={{ margin: 0 }}>Confirm Password *</label>
                  {signupConfirmPassword && (
                    <span style={{ fontSize: '11px', fontWeight: 700, color: signupPassword === signupConfirmPassword ? 'var(--primary)' : 'var(--rose)' }}>
                      {signupPassword === signupConfirmPassword ? '✓ Passwords match' : '✗ Passwords do not match'}
                    </span>
                  )}
                </div>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showSignupConfirmPass ? 'text' : 'password'}
                    className="form-input"
                    placeholder="Re-enter password"
                    value={signupConfirmPassword}
                    onChange={(e) => setSignupConfirmPassword(e.target.value)}
                    style={{ paddingLeft: '40px', paddingRight: '44px' }}
                    required
                    minLength={6}
                  />
                  <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                  <PasswordToggleButton visible={showSignupConfirmPass} onToggle={() => setShowSignupConfirmPass((v) => !v)} />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={signupSubmitting}
                style={{
                  height: '48px',
                  fontSize: '14px',
                  fontWeight: 800,
                  marginTop: '16px',
                  background: role === 'admin'
                    ? 'linear-gradient(135deg, var(--amber), #d97706)'
                    : 'linear-gradient(135deg, var(--primary), #059669)',
                  borderColor: role === 'admin' ? 'var(--amber)' : 'var(--primary)',
                  color: '#0b0f19'
                }}
              >
                <CheckCircle2 size={18} />
                <span>{signupSubmitting ? 'Registering Account...' : 'Complete Registration & Launch Fit Health →'}</span>
              </button>
            </form>
          </div>
        ) : (
          /* Normal Sign In Form */
          <>
            {/* Security & Access Notice */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              background: role === 'admin' ? 'rgba(245, 158, 11, 0.08)' : 'rgba(16, 185, 129, 0.08)',
              border: role === 'admin' ? '1px solid rgba(245, 158, 11, 0.25)' : '1px solid rgba(16, 185, 129, 0.25)',
              borderRadius: '12px',
              marginBottom: '16px'
            }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: role === 'admin' ? 'var(--amber)' : 'var(--primary)' }}>
                {role === 'admin' ? '🛡️ Gym Admin Secure Login' : '🏋️ Gym Member Secure Login'}
              </span>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                {role === 'admin' ? 'Admin Portal Access' : 'Verified Accounts Only'}
              </span>
            </div>

            {/* Auth Method 2-Option Switcher: Password vs Email OTP */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px',
              background: 'var(--bg-primary)', padding: '3px',
              borderRadius: '10px', marginBottom: '16px', border: '1px solid var(--border-color)'
            }}>
              <button
                type="button"
                onClick={() => { setAuthMethod('password'); setError(''); }}
                style={{
                  padding: '8px 4px', borderRadius: '7px', border: 'none',
                  background: authMethod === 'password' ? 'var(--bg-surface)' : 'transparent',
                  color: authMethod === 'password' ? 'var(--text-primary)' : 'var(--text-muted)',
                  fontWeight: 700, fontSize: '11px', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'
                }}
              >
                <Lock size={12} />
                <span>Password</span>
              </button>
              <button
                type="button"
                onClick={() => { setAuthMethod('email_otp'); setError(''); }}
                style={{
                  padding: '8px 4px', borderRadius: '7px', border: 'none',
                  background: authMethod === 'email_otp' ? 'var(--bg-surface)' : 'transparent',
                  color: authMethod === 'email_otp' ? 'var(--cyan)' : 'var(--text-muted)',
                  fontWeight: 700, fontSize: '11px', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'
                }}
              >
                <Mail size={12} />
                <span>Email OTP</span>
              </button>
            </div>

            {error && (
              <div style={{
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                borderRadius: '12px',
                padding: '12px 14px',
                marginBottom: '18px'
              }}>
                <div style={{ color: 'var(--rose)', fontSize: '12px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <AlertCircle size={15} />
                  <span>{error}</span>
                </div>
              </div>
            )}

            {/* OPTION A: Password Login (Accepts Email or Mobile Number) */}
            {authMethod === 'password' && (
              <form onSubmit={handlePasswordLogin}>
                <div className="form-group">
                  <label className="form-label">Email Address or Mobile Number *</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="login-identifier"
                      type="text"
                      className="form-input"
                      placeholder="e.g. athlete@fithealth.io or +91 98765 43210"
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                      style={{ paddingLeft: '40px' }}
                      required
                    />
                    <User size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '14px' }} />
                  </div>
                </div>

                <div className="form-group">
                  <div className="flex-between" style={{ marginBottom: '6px' }}>
                    <label className="form-label" style={{ margin: 0 }}>Password *</label>
                    <button
                      type="button"
                      onClick={() => onSwitchToForgot && onSwitchToForgot(loginIdentifier, role)}
                      style={{ fontSize: '12px', color: role === 'admin' ? '#f59e0b' : 'var(--cyan)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      Forgot?
                    </button>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="login-password"
                      type={showLoginPass ? 'text' : 'password'}
                      className="form-input"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      style={{ paddingLeft: '40px', paddingRight: '44px' }}
                      required
                    />
                    <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                    <PasswordToggleButton visible={showLoginPass} onToggle={() => setShowLoginPass((v) => !v)} />
                  </div>
                </div>

                {/* Quick access destination selector */}
                <div style={{ marginTop: '14px', marginBottom: '8px' }}>
                  <label style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                    Quick Access:
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                    <button
                      type="button"
                      onClick={() => setDestinationTab('workout')}
                      style={{
                        padding: '8px 4px', borderRadius: '10px',
                        border: destinationTab === 'workout' ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                        background: destinationTab === 'workout' ? 'rgba(16,185,129,0.2)' : 'var(--bg-surface)',
                        color: destinationTab === 'workout' ? 'var(--primary)' : 'var(--text-secondary)',
                        fontSize: '11px', fontWeight: 700, cursor: 'pointer',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px'
                      }}
                    >
                      <Dumbbell size={15} color="var(--primary)" />
                      <span style={{ fontSize: '10px' }}>Workout</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDestinationTab('nutrition')}
                      style={{
                        padding: '8px 4px', borderRadius: '10px',
                        border: destinationTab === 'nutrition' ? '1px solid var(--cyan)' : '1px solid var(--border-color)',
                        background: destinationTab === 'nutrition' ? 'rgba(6,182,212,0.2)' : 'var(--bg-surface)',
                        color: destinationTab === 'nutrition' ? 'var(--cyan)' : 'var(--text-secondary)',
                        fontSize: '11px', fontWeight: 700, cursor: 'pointer',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px'
                      }}
                    >
                      <Activity size={15} color="var(--cyan)" />
                      <span style={{ fontSize: '10px' }}>Nutrition</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDestinationTab('gyms')}
                      style={{
                        padding: '8px 4px', borderRadius: '10px',
                        border: destinationTab === 'gyms' ? '1px solid var(--amber)' : '1px solid var(--border-color)',
                        background: destinationTab === 'gyms' ? 'rgba(245,158,11,0.2)' : 'var(--bg-surface)',
                        color: destinationTab === 'gyms' ? 'var(--amber)' : 'var(--text-secondary)',
                        fontSize: '11px', fontWeight: 700, cursor: 'pointer',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px'
                      }}
                    >
                      <ShieldCheck size={15} color="var(--amber)" />
                      <span style={{ fontSize: '10px' }}>Gyms</span>
                    </button>
                  </div>
                </div>

                <button
                  id="btn-login-submit"
                  type="submit"
                  className="btn btn-primary btn-full"
                  style={{
                    height: '48px', fontSize: '15px', marginTop: '12px',
                    background: role === 'admin' ? 'linear-gradient(135deg, var(--amber), #d97706)' : undefined
                  }}
                  disabled={loading}
                >
                  <span>{loading ? 'Authenticating...' : role === 'admin' ? 'Login to Admin Portal' : 'Login'}</span>
                  <ArrowRight size={18} />
                </button>
              </form>
            )}

            {/* OPTION B1: Email OTP Login */}
            {authMethod === 'email_otp' && (
              <form onSubmit={handleEmailOTPLogin}>
                <div className="form-group">
                  <label className="form-label">Registered Email Address *</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="Enter your registered email address"
                      value={loginEmail}
                      onChange={(e) => {
                        setEmailLoginOtpSent(false);
                        setEmailLoginOtpCode('');
                        setLoginEmailCooldown(0);
                        setLoginEmailStatus({ state: 'idle', message: '' });
                        setLoginEmail(e.target.value);
                        setError('');
                      }}
                      style={{ paddingLeft: '40px' }}
                      required
                    />
                    <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '14px' }} />
                  </div>
                </div>

                {loginEmailStatus.state !== 'idle' && (
                  <div style={{
                    marginBottom: '12px',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    fontSize: '11px',
                    fontWeight: 700,
                    background: loginEmailStatus.state === 'sent' ? 'rgba(6, 182, 212, 0.12)' : loginEmailStatus.state === 'sending' ? 'rgba(245, 158, 11, 0.12)' : 'rgba(239, 68, 68, 0.12)',
                    border: `1px solid ${loginEmailStatus.state === 'sent' ? 'rgba(6, 182, 212, 0.4)' : loginEmailStatus.state === 'sending' ? 'rgba(245, 158, 11, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`,
                    color: loginEmailStatus.state === 'sent' ? 'var(--cyan)' : loginEmailStatus.state === 'sending' ? 'var(--amber)' : 'var(--rose)'
                  }}>
                    {loginEmailStatus.message}
                  </div>
                )}

                {!emailLoginOtpSent ? (
                  <button
                    type="button"
                    onClick={handleSendEmailLoginOTP}
                    className="btn btn-primary btn-full"
                    style={{
                      height: '46px', fontSize: '14px', marginTop: '8px',
                      background: role === 'admin' ? 'linear-gradient(135deg, var(--amber), #d97706)' : undefined
                    }}
                    disabled={sendingEmailLoginOtp}
                  >
                    <span>{sendingEmailLoginOtp ? 'Dispatching Verification Code...' : 'Send 6-Digit Email Code'}</span>
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <div>
                    <div className="form-group" style={{ marginBottom: '16px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <label className="form-label" style={{ margin: 0, fontWeight: 800, color: 'var(--cyan)' }}>
                          Enter 6-Digit Email Code *
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            setEmailLoginOtpSent(false);
                            setEmailLoginOtpCode('');
                            setLoginEmailStatus({ state: 'idle', message: '' });
                          }}
                          style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '11px', cursor: 'pointer' }}
                        >
                          Change Email
                        </button>
                      </div>

                      <OtpPinInput
                        value={emailLoginOtpCode}
                        onChange={setEmailLoginOtpCode}
                        role={role}
                        error={Boolean(error)}
                        autoFocus={true}
                      />

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Expires in 10 minutes</span>
                        {loginEmailCooldown > 0 ? (
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Resend in {loginEmailCooldown}s</span>
                        ) : (
                          <button
                            type="button"
                            onClick={handleSendEmailLoginOTP}
                            disabled={sendingEmailLoginOtp}
                            style={{ background: 'none', border: 'none', color: 'var(--cyan)', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}
                          >
                            {sendingEmailLoginOtp ? 'Sending...' : 'Resend Code'}
                          </button>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-full"
                      style={{
                        height: '48px', fontSize: '15px', marginTop: '16px',
                        background: role === 'admin' ? 'linear-gradient(135deg, var(--amber), #d97706)' : undefined
                      }}
                      disabled={loading || emailLoginOtpCode.length !== 6}
                    >
                      <CheckCircle2 size={18} />
                      <span>{loading ? 'Authenticating...' : 'Verify Code & Sign In →'}</span>
                    </button>
                  </div>
                )}
              </form>
            )}
          </>
        )}
      </div>

      <div style={{ textAlign: 'center', marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
          {authMode === 'signup' ? (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => { setAuthMode('signin'); setError(''); }}
                style={{
                  color: role === 'admin' ? 'var(--amber)' : 'var(--primary)',
                  fontWeight: 800,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
              >
                Sign In to Your Account →
              </button>
            </>
          ) : (
            <>
              Don't have an account yet?{' '}
              <button
                type="button"
                onClick={() => {
                  setRole('member');
                  setAuthMode('signup');
                  setError('');
                  const candidate = (loginIdentifier || email || '').trim();
                  if (candidate.includes('@') && !signupEmail) {
                    setSignupEmail(candidate);
                    setSignupPassword(password || '');
                    const prefix = candidate.split('@')[0].replace(/[._0-9]/g, ' ').trim();
                    setSignupName(prefix ? prefix.charAt(0).toUpperCase() + prefix.slice(1) : 'Athlete');
                  }
                }}
                style={{
                  color: 'var(--primary)',
                  fontWeight: 800,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
              >
                Create Account →
              </button>
            </>
          )}
        </p>

        <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>
          {role === 'admin' ? (
            <>
              Switch back to{' '}
              <button
                type="button"
                onClick={() => handleSelectRole('member')}
                style={{
                  color: 'var(--cyan)',
                  fontWeight: 700,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
              >
                🏋️ Gym Member Login
              </button>
            </>
          ) : (
            <>
              Gym Staff or Facility Manager?{' '}
              <button
                type="button"
                onClick={() => handleSelectRole('admin')}
                style={{
                  color: 'var(--amber)',
                  fontWeight: 700,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
              >
                🛡️ Sign In to Admin Portal →
              </button>
            </>
          )}
        </p>
      </div>
      </div>
    </div>
  );
};
