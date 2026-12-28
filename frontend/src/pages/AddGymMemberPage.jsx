import React, { useState, useEffect } from 'react';
import {
  UserPlus,
  ShieldCheck,
  CheckCircle,
  Copy,
  Clock,
  Sparkles,
  MapPin,
  Calendar,
  AlertCircle,
  QrCode,
  ArrowRight,
  RefreshCw,
  Check,
  Dumbbell,
  Phone,
  Mail,
  User,
  Tag,
  Edit3,
  Building2,
  Plus,
  Trash2,
  X,
  RotateCcw,
  Sliders,
  Eye,
  EyeOff,
  Banknote,
  CreditCard,
  Shield
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useFitness } from '../contexts/FitnessContext';
import { api } from '../services/api';
import { launchRazorpayMembershipCheckout } from '../services/razorpayCheckout';

export const AddGymMemberPage = ({ onNavigate }) => {
  const { user } = useAuth();
  const { showToast } = useFitness();

  const [loading, setLoading] = useState(false);
  const [fetchingHistory, setFetchingHistory] = useState(true);
  const [applications, setApplications] = useState([]);
  const [copiedCode, setCopiedCode] = useState(null);
  const [latestCode, setLatestCode] = useState(null);

  // Customization Tag Mode for Gym Facility & Location
  const [isCustomGym, setIsCustomGym] = useState(false);

  // Enrollment Form State
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    gymName: 'rsv gym and sports club',
    gymId: 'gym_1',
    gymLocation: '442 Fitness Boulevard, Downtown Metro',
    isCustomGym: false,
    plan: 'Monthly Pro Fitness',
    planId: 'plan_monthly',
    amount: 1999,
    durationDays: 30,
    preferredTrainer: 'Coach Marcus Vance (CSCS, USAW-2)',
    notes: ''
  });

  const availableGyms = [
    { id: 'gym_1', name: 'rsv gym and sports club', address: '442 Fitness Boulevard, Downtown Metro' },
    { id: 'gym_2', name: 'Iron Fortress Barbell Club', address: '12 West Avenue, North Sector' },
    { id: 'gym_3', name: 'Peak Performance CrossFit', address: '88 Olympic Way, South Hub' }
  ];

  const [availablePlans, setAvailablePlans] = useState([]);
  const [allAdminPlans, setAllAdminPlans] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('cash'); // 'cash' | 'online'
  const [gatewayConfig, setGatewayConfig] = useState({ configured: false, gateway: 'razorpay', message: '' });
  const [paymentError, setPaymentError] = useState('');
  const [showManageForm, setShowManageForm] = useState(false);
  const [editingPlanId, setEditingPlanId] = useState(null);
  const [feeForm, setFeeForm] = useState({
    name: '',
    tag: '',
    price: '',
    durationDays: '30',
    description: '',
    is_active: true
  });
  const [savingFee, setSavingFee] = useState(false);
  const [feeFeedback, setFeeFeedback] = useState({ type: '', text: '' });

  const isAdmin = (user?.role || '').toLowerCase() === 'admin';

  const trainers = [
    'Coach Marcus Vance (CSCS, USAW-2)',
    'Coach Priya Nair (Kettlebell & Mobility)',
    'Coach Vikram Rao (Strength & Powerlifting)',
    'None Assigned (General Floor Access)'
  ];

  const loadFeeStructure = async (gymId = 'gym_1') => {
    try {
      const targetGym = gymId && gymId !== 'custom' ? gymId : 'gym_1';
      const res = await api.getGymFees(targetGym);
      if (res && res.success) {
        const rawAll = res.feePlans || [];
        const rawActive = (res.publishedPlans || rawAll.filter(p => p.is_active !== false));
        const mapPlan = (p) => ({
          id: p.id,
          name: p.name,
          durationDays: Number(p.duration_days ?? p.durationDays ?? 30),
          amount: Number(p.price ?? p.amount ?? 0),
          tag: p.badge || p.tag || (p.is_popular ? 'Most Popular' : ''),
          description: p.description || '',
          is_active: p.is_active !== false
        });

        setAllAdminPlans(rawAll.map(mapPlan));
        const mappedActive = rawActive.map(mapPlan);
        setAvailablePlans(mappedActive);

        // Synchronize selected plan with loaded active plans
        setFormData(prev => {
          const match = mappedActive.find(p => p.id === prev.planId);
          if (match) {
            return {
              ...prev,
              plan: match.name,
              amount: match.amount,
              durationDays: match.durationDays
            };
          } else if (mappedActive.length > 0) {
            return {
              ...prev,
              plan: mappedActive[0].name,
              planId: mappedActive[0].id,
              amount: mappedActive[0].amount,
              durationDays: mappedActive[0].durationDays
            };
          }
          return prev;
        });
      }
    } catch (err) {
      console.warn('Could not load fee structure:', err.message);
    }
  };

  const resetFeeForm = () => {
    setEditingPlanId(null);
    setFeeForm({ name: '', tag: '', price: '', durationDays: '30', description: '', is_active: true });
  };

  const handleOpenAddFee = () => {
    resetFeeForm();
    setFeeFeedback({ type: '', text: '' });
    setShowManageForm(true);
  };

  const handleOpenEditFee = (plan) => {
    setEditingPlanId(plan.id);
    setFeeForm({
      name: plan.name || '',
      tag: plan.tag || '',
      price: String(plan.amount ?? 0),
      durationDays: String(plan.durationDays ?? 30),
      description: plan.description || '',
      is_active: plan.is_active !== false
    });
    setFeeFeedback({ type: '', text: '' });
    setShowManageForm(true);
  };

  const handleSaveFeePlan = async (e) => {
    e.preventDefault();
    setFeeFeedback({ type: '', text: '' });
    const cleanName = feeForm.name.trim();
    const numPrice = Number(feeForm.price);
    const numDuration = Number(feeForm.durationDays);

    if (!cleanName) {
      setFeeFeedback({ type: 'error', text: 'Plan name is required.' });
      return;
    }
    if (feeForm.price === '' || isNaN(numPrice) || numPrice < 0) {
      setFeeFeedback({ type: 'error', text: 'Price must be 0 or more.' });
      return;
    }
    if (isNaN(numDuration) || numDuration < 1) {
      setFeeFeedback({ type: 'error', text: 'Duration must be at least 1 day.' });
      return;
    }

    setSavingFee(true);
    try {
      const targetGym = formData.gymId && formData.gymId !== 'custom' ? formData.gymId : 'gym_1';
      const payload = {
        gym_id: targetGym,
        name: cleanName,
        badge: feeForm.tag.trim(),
        tag: feeForm.tag.trim(),
        is_popular: feeForm.tag.trim().toLowerCase() === 'most popular',
        price: numPrice,
        duration_days: numDuration,
        description: feeForm.description.trim(),
        is_active: feeForm.is_active
      };

      const res = editingPlanId
        ? await api.updateFeePlan(editingPlanId, payload)
        : await api.createFeePlan(payload);

      if (res && res.success) {
        await loadFeeStructure(targetGym);
        setFeeFeedback({ type: 'success', text: res.message || 'Fee plan saved successfully.' });
        showToast(res.message || 'Fee plan saved successfully!', 'success');
        setShowManageForm(false);
        resetFeeForm();
      } else {
        setFeeFeedback({ type: 'error', text: res?.message || 'Failed to save fee plan.' });
      }
    } catch (err) {
      setFeeFeedback({ type: 'error', text: err.message || 'Failed to save fee plan.' });
      showToast(err.message || 'Failed to save fee plan', 'error');
    } finally {
      setSavingFee(false);
    }
  };

  const handleTogglePlanActive = async (plan) => {
    setFeeFeedback({ type: '', text: '' });
    try {
      const res = await api.updateFeePlan(plan.id, { is_active: !plan.is_active });
      if (res && res.success) {
        await loadFeeStructure(formData.gymId);
        const msg = `"${plan.name}" is now ${!plan.is_active ? 'Active (visible to members)' : 'Hidden from members'}.`;
        setFeeFeedback({ type: 'success', text: msg });
        showToast(msg, 'info');
      }
    } catch (err) {
      setFeeFeedback({ type: 'error', text: err.message || 'Could not update plan visibility.' });
    }
  };

  const handleDeleteFeePlan = async (plan) => {
    if (!window.confirm(`Are you sure you want to delete "${plan.name}"? Existing enrolled memberships will keep their original plan details.`)) {
      return;
    }
    setFeeFeedback({ type: '', text: '' });
    try {
      const res = await api.deleteFeePlan(plan.id);
      if (res && res.success) {
        await loadFeeStructure(formData.gymId);
        const msg = res.message || `Deleted "${plan.name}".`;
        setFeeFeedback({ type: 'success', text: msg });
        showToast(msg, 'info');
      }
    } catch (err) {
      setFeeFeedback({ type: 'error', text: err.message || 'Could not delete plan.' });
    }
  };

  const loadApplications = async () => {
    try {
      setFetchingHistory(true);
      const res = await api.getMyMembershipApplications();
      if (res && res.success) {
        setApplications(res.applications || []);
        // If there is an active/pending code, set the latest code
        if (res.applications && res.applications.length > 0) {
          const pending = res.applications.find(a => a.status === 'Pending Admin Verification');
          if (pending) {
            setLatestCode(pending);
          }
        }
      }
    } catch (err) {
      console.warn('Could not fetch existing applications:', err.message);
    } finally {
      setFetchingHistory(false);
    }
  };

  useEffect(() => {
    loadApplications();
    loadFeeStructure(formData.gymId || 'gym_1');
    api.getPaymentGatewayConfig()
      .then(res => {
        if (res && res.success) setGatewayConfig(res);
      })
      .catch(() => {});
  }, []);

  const handlePlanSelect = (selectedPlan) => {
    setFormData(prev => ({
      ...prev,
      plan: selectedPlan.name,
      planId: selectedPlan.id,
      amount: selectedPlan.amount,
      durationDays: selectedPlan.durationDays
    }));
  };

  const handleGymSelect = (e) => {
    const val = e.target.value;
    if (val === 'custom') {
      setIsCustomGym(true);
      setFormData(prev => ({
        ...prev,
        gymId: 'custom',
        gymName: '',
        gymLocation: '',
        isCustomGym: true
      }));
      return;
    }

    const selected = availableGyms.find(g => g.id === val);
    if (selected) {
      setIsCustomGym(false);
      setFormData(prev => ({
        ...prev,
        gymId: selected.id,
        gymName: selected.name,
        gymLocation: selected.address,
        isCustomGym: false
      }));
      loadFeeStructure(selected.id);
    }
  };

  const handleToggleCustomGym = () => {
    if (isCustomGym) {
      const defaultGym = availableGyms[0];
      setIsCustomGym(false);
      setFormData(prev => ({
        ...prev,
        gymId: defaultGym.id,
        gymName: defaultGym.name,
        gymLocation: defaultGym.address,
        isCustomGym: false
      }));
    } else {
      setIsCustomGym(true);
      setFormData(prev => ({
        ...prev,
        gymId: 'custom',
        gymName: '',
        gymLocation: '',
        isCustomGym: true
      }));
    }
  };

  const handleCopyCode = (code) => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    showToast(`Verification code ${code} copied to clipboard!`, 'success');
    setTimeout(() => setCopiedCode(null), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPaymentError('');
    if (!formData.name || !formData.email) {
      showToast('Please provide your name and email.', 'error');
      return;
    }

    if (isCustomGym && !formData.gymName?.trim()) {
      showToast('Please enter the custom gym name.', 'error');
      return;
    }

    if (!formData.planId) {
      showToast('Please select an active membership plan.', 'error');
      return;
    }

    try {
      setLoading(true);
      const basePayload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        gymId: formData.gymId,
        gymName: isCustomGym ? formData.gymName.trim() : formData.gymName,
        gymLocation: isCustomGym ? (formData.gymLocation || '').trim() : formData.gymLocation,
        isCustomGym,
        planId: formData.planId,
        plan: formData.plan,
        preferredTrainer: formData.preferredTrainer,
        notes: formData.notes,
        paymentMethod
      };

      if (paymentMethod === 'cash') {
        const res = await api.createMembershipPaymentApplication(basePayload);
        if (res && res.success) {
          setLatestCode(res.application);
          showToast(res.message || 'Cash membership application submitted! Confirm payment with admin at reception.', 'info');
          await loadApplications();
        } else {
          showToast(res.message || 'Failed to submit cash application', 'error');
        }
        return;
      }

      // Online Payment via official Razorpay Checkout
      const orderRes = await api.createOnlinePaymentOrder(basePayload);
      if (!orderRes || !orderRes.success) {
        throw new Error(orderRes?.message || 'Unable to initialize online checkout order.');
      }

      const verifyRes = await launchRazorpayMembershipCheckout({
        orderData: orderRes,
        gymName: basePayload.gymName,
        planName: basePayload.plan
      });

      if (verifyRes && verifyRes.success) {
        setLatestCode(verifyRes.application);
        showToast(
          `Payment verified! Verification code ${verifyRes.verificationCode} generated and emailed.`,
          'success'
        );
        await loadApplications();
      }
    } catch (err) {
      const msg = err.message || 'Payment or application error occurred.';
      setPaymentError(msg);
      showToast(msg, 'error');
      await loadApplications();
    } finally {
      setLoading(false);
    }
  };

  const handleRetryOnlinePayment = async (app) => {
    setPaymentError('');
    try {
      setLoading(true);
      const orderRes = await api.createOnlinePaymentOrder({ applicationId: app.applicationId || app.id });
      const verifyRes = await launchRazorpayMembershipCheckout({
        orderData: orderRes,
        gymName: app.gymName,
        planName: app.planName || app.plan
      });
      if (verifyRes && verifyRes.success) {
        setLatestCode(verifyRes.application);
        showToast(`Payment verified! Code: ${verifyRes.verificationCode}`, 'success');
        await loadApplications();
      }
    } catch (err) {
      setPaymentError(err.message || 'Online checkout failed.');
      showToast(err.message || 'Online checkout failed', 'error');
      await loadApplications();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1060px', margin: '0 auto', padding: '20px 16px 80px' }}>
      {/* Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.12) 0%, rgba(6, 182, 212, 0.08) 100%)',
        border: '1px solid rgba(34, 197, 94, 0.25)',
        borderRadius: '16px',
        padding: '24px 20px',
        marginBottom: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #22c55e, #06b6d4)',
            color: '#0b0f19',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(34, 197, 94, 0.35)'
          }}>
            <UserPlus size={24} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span className="badge badge-success" style={{ fontSize: '10px', letterSpacing: '0.5px' }}>
                GYM FEE STRUCTURE
              </span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>• Membership Plans &amp; Enrollment</span>
            </div>
            <h1 style={{ fontSize: '22px', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
              Gym Fee Structure
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '4px 0 0', lineHeight: 1.5 }}>
              View available gym membership plans and pricing in ₹ INR, select a tier, and generate your enrollment <strong>Verification Code</strong>.
            </p>
          </div>
        </div>

        {user?.role === 'admin' && (
          <button
            type="button"
            onClick={() => onNavigate && onNavigate('admin')}
            className="btn btn-secondary"
            style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <ShieldCheck size={14} color="var(--primary)" />
            Open Admin Verify Section
            <ArrowRight size={14} />
          </button>
        )}
      </div>

      {/* Admin-Only Manage Fees Section */}
      {isAdmin && (
        <div id="admin-manage-fees-section" className="card" style={{ padding: '22px', borderRadius: '16px', marginBottom: '24px', border: '1px solid rgba(34, 197, 94, 0.35)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sliders size={18} color="var(--primary)" />
                <h2 style={{ fontSize: '18px', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
                  Manage Fees
                </h2>
                <span className="badge badge-success" style={{ fontSize: '10px' }}>ADMIN ONLY</span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
                Add, edit, hide, or delete membership plans. Changes sync immediately to members.
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenAddFee}
              className="btn btn-sm btn-primary"
              style={{ gap: '6px', fontSize: '12px', fontWeight: 700 }}
            >
              <Plus size={14} /> Add Plan
            </button>
          </div>

          {feeFeedback.text && (
            <div
              className="card"
              style={{
                padding: '10px 14px',
                marginBottom: '14px',
                fontSize: '12px',
                borderRadius: '10px',
                background: feeFeedback.type === 'error' ? 'var(--rose-subtle)' : 'rgba(34, 197, 94, 0.12)',
                borderColor: feeFeedback.type === 'error' ? 'var(--rose)' : 'var(--primary)',
                color: feeFeedback.type === 'error' ? 'var(--rose)' : 'var(--primary)'
              }}
            >
              {feeFeedback.text}
            </div>
          )}

          {showManageForm && (
            <form
              onSubmit={handleSaveFeePlan}
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid rgba(34, 197, 94, 0.35)',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '13px', color: 'var(--primary)' }}>
                  {editingPlanId ? 'Edit Membership Plan' : 'Add New Membership Plan'}
                </strong>
                <button
                  type="button"
                  onClick={() => { setShowManageForm(false); resetFeeForm(); }}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  <X size={16} />
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px' }}>
                <div>
                  <label className="form-label" style={{ fontSize: '11px' }}>Plan Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Monthly Pro Fitness"
                    value={feeForm.name}
                    onChange={(e) => setFeeForm({ ...feeForm, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="form-label" style={{ fontSize: '11px' }}>Tag (Optional)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Most Popular, Best Value"
                    value={feeForm.tag}
                    onChange={(e) => setFeeForm({ ...feeForm, tag: e.target.value })}
                  />
                </div>
                <div>
                  <label className="form-label" style={{ fontSize: '11px' }}>Price (₹ INR) *</label>
                  <input
                    type="number"
                    min="0"
                    className="form-input"
                    placeholder="500"
                    value={feeForm.price}
                    onChange={(e) => setFeeForm({ ...feeForm, price: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="form-label" style={{ fontSize: '11px' }}>Duration (Days) *</label>
                  <input
                    type="number"
                    min="1"
                    className="form-input"
                    placeholder="30"
                    value={feeForm.durationDays}
                    onChange={(e) => setFeeForm({ ...feeForm, durationDays: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="form-label" style={{ fontSize: '11px' }}>Short Description</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Brief summary of included gym access & perks"
                  value={feeForm.description}
                  onChange={(e) => setFeeForm({ ...feeForm, description: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={feeForm.is_active}
                    onChange={(e) => setFeeForm({ ...feeForm, is_active: e.target.checked })}
                  />
                  <span>Active (visible to members)</span>
                </label>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => { setShowManageForm(false); resetFeeForm(); }}
                    className="btn btn-sm btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingFee}
                    className="btn btn-sm btn-primary"
                    style={{ gap: '6px' }}
                  >
                    <Check size={14} />
                    <span>{savingFee ? 'Saving...' : (editingPlanId ? 'Save Changes' : 'Create Plan')}</span>
                  </button>
                </div>
              </div>
            </form>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
            {allAdminPlans.map((plan) => (
              <div
                key={plan.id}
                style={{
                  background: 'var(--bg-surface)',
                  border: plan.is_active ? '1px solid var(--border-color)' : '1px dashed rgba(244, 63, 94, 0.45)',
                  borderRadius: '12px',
                  padding: '14px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '10px',
                  opacity: plan.is_active ? 1 : 0.72
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '10px', fontWeight: 800, color: 'var(--primary)' }}>
                      {plan.tag || 'Standard'}
                    </span>
                    <span className={`badge ${plan.is_active ? 'badge-success' : 'badge-rose'}`} style={{ fontSize: '9px' }}>
                      {plan.is_active ? 'ACTIVE' : 'HIDDEN'}
                    </span>
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
                    {plan.name}
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 900, color: '#22c55e', marginTop: '2px' }}>
                    ₹{Number(plan.amount).toLocaleString('en-IN')} <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>/ {plan.durationDays} {plan.durationDays === 1 ? 'day' : 'days'}</span>
                  </div>
                  {plan.description && (
                    <p style={{ fontSize: '11px', color: 'var(--text-secondary)', margin: '4px 0 0', lineHeight: 1.4 }}>
                      {plan.description}
                    </p>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', borderTop: '1px solid var(--border-color)', paddingTop: '10px' }}>
                  <button
                    type="button"
                    onClick={() => handleOpenEditFee(plan)}
                    className="btn btn-xs btn-secondary"
                    style={{ gap: '4px', fontSize: '11px' }}
                  >
                    <Edit3 size={12} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTogglePlanActive(plan)}
                    className="btn btn-xs btn-outline"
                    style={{ gap: '4px', fontSize: '11px' }}
                  >
                    {plan.is_active ? <EyeOff size={12} /> : <Eye size={12} />}
                    <span>{plan.is_active ? 'Hide' : 'Show'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteFeePlan(plan)}
                    className="btn btn-xs btn-outline"
                    style={{ gap: '4px', fontSize: '11px', color: 'var(--rose)', borderColor: 'rgba(244, 63, 94, 0.35)' }}
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grid Layout: Active Pass Card & Form */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: latestCode ? 'repeat(auto-fit, minmax(320px, 1fr))' : '1fr',
        gap: '24px',
        marginBottom: '28px'
      }}>
        {/* Pass Code Card (Displays when code is generated or user has pending code) */}
        {latestCode && (
          <div className="card" style={{
            border: latestCode.status === 'Active'
              ? '2px solid rgba(34, 197, 94, 0.6)'
              : '2px solid rgba(6, 182, 212, 0.6)',
            background: 'linear-gradient(180deg, var(--bg-surface) 0%, rgba(11, 15, 25, 0.85) 100%)',
            boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
            borderRadius: '16px',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Hologram Accent Bar */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: latestCode.status === 'Active'
                ? 'linear-gradient(90deg, #22c55e, #10b981)'
                : 'linear-gradient(90deg, #06b6d4, #3b82f6)'
            }} />

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <QrCode size={16} color="var(--primary)" />
                    <span style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--primary)' }}>
                      DIGITAL GYM PASS
                    </span>
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '4px 0 0' }}>
                    {latestCode.name}
                  </h3>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    {latestCode.email}
                  </span>
                </div>
                <span className={`badge ${
                  (latestCode.membershipStatus || latestCode.status) === 'Active'
                    ? 'badge-success'
                    : latestCode.paymentStatus === 'Paid'
                      ? 'badge-primary'
                      : 'badge-warning'
                }`} style={{ fontSize: '11px' }}>
                  {(latestCode.membershipStatus || latestCode.status) === 'Active'
                    ? 'Active & Enrolled'
                    : latestCode.paymentStatus === 'Paid'
                      ? 'Paid • Pending Admin Activation'
                      : (latestCode.paymentStatus || latestCode.status)}
                </span>
              </div>

              {/* Large Monospace Verification Code Display OR Pending Cash/Online Notice */}
              {latestCode.verificationCode ? (
                <div style={{
                  background: 'rgba(0, 0, 0, 0.35)',
                  border: '1.5px dashed rgba(6, 182, 212, 0.45)',
                  borderRadius: '12px',
                  padding: '16px',
                  textAlign: 'center',
                  margin: '14px 0'
                }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
                    Membership Verification Code (Present to Admin)
                  </div>
                  <div style={{
                    fontSize: '26px',
                    fontWeight: 900,
                    fontFamily: 'monospace',
                    letterSpacing: '2.5px',
                    color: '#22c55e',
                    textShadow: '0 0 16px rgba(34, 197, 94, 0.4)'
                  }}>
                    {latestCode.verificationCode}
                  </div>
                  <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'center' }}>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(latestCode.verificationCode)}
                      className="btn btn-sm btn-secondary"
                      style={{ fontSize: '11px', gap: '6px' }}
                    >
                      {copiedCode === latestCode.verificationCode ? <Check size={13} color="#22c55e" /> : <Copy size={13} />}
                      {copiedCode === latestCode.verificationCode ? 'Copied to Clipboard!' : 'Copy Verification Code'}
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{
                  background: 'rgba(245, 158, 11, 0.1)',
                  border: '1.5px dashed rgba(245, 158, 11, 0.45)',
                  borderRadius: '12px',
                  padding: '14px',
                  textAlign: 'center',
                  margin: '14px 0'
                }}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#fbbf24' }}>
                    {latestCode.paymentStatus === 'Pending Cash Payment'
                      ? '⏳ Pending Cash Payment at Reception'
                      : `Payment Status: ${latestCode.paymentStatus || 'Incomplete'}`}
                  </div>
                  <p style={{ fontSize: '11px', color: 'var(--text-secondary)', margin: '6px 0 0', lineHeight: 1.45 }}>
                    {latestCode.paymentStatus === 'Pending Cash Payment'
                      ? `Pay ₹${Number(latestCode.amount || 0).toLocaleString('en-IN')} cash at ${latestCode.gymName} front desk. Your verification code will appear here once the admin confirms receipt of cash.`
                      : 'Complete verified online payment to generate your membership verification code.'}
                  </p>
                  {latestCode.paymentMode === 'online' && latestCode.paymentStatus !== 'Paid' && (
                    <button
                      type="button"
                      onClick={() => handleRetryOnlinePayment(latestCode)}
                      disabled={loading}
                      className="btn btn-sm btn-primary"
                      style={{ marginTop: '10px', fontSize: '11px' }}
                    >
                      Retry Razorpay Payment
                    </button>
                  )}
                </div>
              )}

              {/* Details List */}
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
                  <span>Home Gym:</span>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end' }}>
                      <strong style={{ color: 'var(--text-primary)' }}>{latestCode.gymName}</strong>
                      {latestCode.isCustomGym && (
                        <span className="badge badge-primary" style={{ fontSize: '9px', padding: '1px 5px', gap: '2px', display: 'inline-flex', alignItems: 'center' }}>
                          <Tag size={9} />
                          CUSTOM
                        </span>
                      )}
                    </div>
                    {latestCode.gymLocation && (
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginTop: '2px' }}>
                        📍 {latestCode.gymLocation}
                      </span>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
                  <span>Plan Tier:</span>
                  <strong style={{ color: 'var(--text-primary)' }}>{latestCode.planName || latestCode.plan} ({latestCode.planDuration || latestCode.durationDays} Days)</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
                  <span>Fee / Amount:</span>
                  <strong style={{ color: '#22c55e' }}>₹{Number(latestCode.amount || 0).toLocaleString('en-IN')}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
                  <span>Payment Gateway / Method:</span>
                  <strong style={{ color: 'var(--text-primary)' }}>
                    {latestCode.gateway ? `${latestCode.gateway} • ` : ''}{latestCode.paymentMethod || 'Pending'}
                  </strong>
                </div>
                {latestCode.bankName && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
                    <span>Bank / Issuer (Gateway Reported):</span>
                    <strong style={{ color: 'var(--cyan)' }}>{latestCode.bankName}</strong>
                  </div>
                )}
                {latestCode.gatewayTransactionId && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
                    <span>Transaction ID:</span>
                    <code style={{ color: 'var(--cyan)', fontSize: '11px' }}>{latestCode.gatewayTransactionId}</code>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
                  <span>Payment Status:</span>
                  <strong style={{ color: latestCode.paymentStatus === 'Paid' ? '#22c55e' : '#fbbf24' }}>
                    {latestCode.paymentStatus || 'Pending'}
                  </strong>
                </div>
                {latestCode.expiresAt && (latestCode.membershipStatus === 'Active' || latestCode.status === 'Active') && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
                    <span>Valid Until:</span>
                    <strong style={{ color: '#22c55e' }}>{String(latestCode.expiresAt).split('T')[0]}</strong>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '4px' }}>
                  <span>Created:</span>
                  <span>{new Date(latestCode.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Instruction Footer */}
            <div style={{
              marginTop: '16px',
              padding: '12px',
              borderRadius: '8px',
              background: 'rgba(59, 130, 246, 0.08)',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              fontSize: '11px',
              color: 'var(--text-secondary)',
              lineHeight: 1.5
            }}>
              <strong style={{ color: 'var(--cyan)' }}>Workflow Status:</strong>
              <div style={{ marginTop: '4px' }}>
                {latestCode.verificationCode ? (
                  <>
                    1. Payment verified — code <strong>{latestCode.verificationCode}</strong> generated.<br />
                    2. Present this code to your gym administrator.<br />
                    3. Once activated by Admin, your Digital Gym Pass becomes active in your Dashboard.
                  </>
                ) : (
                  <>
                    1. Application recorded as <strong>{latestCode.paymentStatus || 'Pending'}</strong>.<br />
                    2. Verification code is generated only after verified payment or Admin cash confirmation.
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Member Application Form */}
        <div className="card" style={{ padding: '24px', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              background: 'rgba(34, 197, 94, 0.15)',
              color: '#22c55e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Dumbbell size={18} />
            </div>
            <div>
              <h2 style={{ fontSize: '17px', fontWeight: 700, margin: 0 }}>
                Membership Application Form
              </h2>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                Fill in member details to produce an active verification code pass
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {/* Name & Email Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
              <div>
                <label className="form-label" style={{ fontSize: '11px', fontWeight: 700 }}>
                  <User size={12} style={{ display: 'inline', marginRight: '4px' }} />
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  className="form-input"
                  placeholder="e.g. Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{ fontSize: '13px', height: '40px' }}
                />
              </div>

              <div>
                <label className="form-label" style={{ fontSize: '11px', fontWeight: 700 }}>
                  <Mail size={12} style={{ display: 'inline', marginRight: '4px' }} />
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  className="form-input"
                  placeholder="alex@fitness.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{ fontSize: '13px', height: '40px' }}
                />
              </div>
            </div>

            {/* Phone & Gym Selector Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
              <div>
                <label className="form-label" style={{ fontSize: '11px', fontWeight: 700 }}>
                  <Phone size={12} style={{ display: 'inline', marginRight: '4px' }} />
                  Contact Phone Number
                </label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  style={{ fontSize: '13px', height: '40px' }}
                />
              </div>

              {/* Gym Facility with Customization Tag */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label className="form-label" style={{ fontSize: '11px', fontWeight: 700, margin: 0 }}>
                    <MapPin size={12} style={{ display: 'inline', marginRight: '4px' }} />
                    Home Gym Facility
                  </label>

                  {/* Customization Tag Button */}
                  <button
                    type="button"
                    onClick={handleToggleCustomGym}
                    style={{
                      fontSize: '10px',
                      padding: '2px 8px',
                      cursor: 'pointer',
                      borderRadius: '6px',
                      border: isCustomGym ? '1px solid var(--cyan)' : '1px solid var(--primary)',
                      background: isCustomGym ? 'rgba(6, 182, 212, 0.15)' : 'rgba(34, 197, 94, 0.12)',
                      color: isCustomGym ? 'var(--cyan)' : 'var(--primary)',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      transition: 'all 0.2s ease'
                    }}
                    title="Click to toggle custom gym name and location"
                  >
                    <Tag size={10} />
                    {isCustomGym ? '🏷️ Custom Gym Active' : '+ Customization Tag'}
                  </button>
                </div>

                {!isCustomGym ? (
                  <>
                    <select
                      className="form-input"
                      value={formData.gymId}
                      onChange={handleGymSelect}
                      style={{ fontSize: '13px', height: '40px' }}
                    >
                      {availableGyms.map(gym => (
                        <option key={gym.id} value={gym.id}>
                          {gym.name}
                        </option>
                      ))}
                      <option value="custom">✨ Customize Gym Name & Location (+ Custom Tag)</option>
                    </select>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={10} />
                      {formData.gymLocation || '442 Fitness Boulevard, Downtown Metro'}
                    </div>
                  </>
                ) : (
                  /* Customization Tag Mode: Custom Gym Name & Location Inputs */
                  <div style={{
                    background: 'rgba(6, 182, 212, 0.05)',
                    border: '1.5px dashed rgba(6, 182, 212, 0.45)',
                    borderRadius: '12px',
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    boxShadow: '0 4px 16px rgba(6, 182, 212, 0.08)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="badge badge-primary" style={{ fontSize: '10px', gap: '4px', display: 'inline-flex', alignItems: 'center', background: 'rgba(6, 182, 212, 0.2)', color: 'var(--cyan)', borderColor: 'rgba(6, 182, 212, 0.4)' }}>
                        <Tag size={10} />
                        CUSTOMIZATION TAG APPLIED
                      </span>
                      <button
                        type="button"
                        onClick={handleToggleCustomGym}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-muted)',
                          fontSize: '11px',
                          cursor: 'pointer',
                          textDecoration: 'underline'
                        }}
                      >
                        Revert to Partner Gyms
                      </button>
                    </div>

                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '3px' }}>
                        <Building2 size={10} style={{ display: 'inline', marginRight: '3px' }} />
                        Custom Gym / Center Name *
                      </label>
                      <input
                        type="text"
                        required={isCustomGym}
                        className="form-input"
                        placeholder="e.g. Golds Gym, Cult.Fit, Powerhouse..."
                        value={formData.gymName}
                        onChange={(e) => setFormData({ ...formData, gymName: e.target.value })}
                        style={{ fontSize: '12px', height: '36px', borderColor: 'rgba(6, 182, 212, 0.4)' }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '3px' }}>
                        <MapPin size={10} style={{ display: 'inline', marginRight: '3px' }} />
                        Custom Gym Location / Branch Address *
                      </label>
                      <input
                        type="text"
                        required={isCustomGym}
                        className="form-input"
                        placeholder="e.g. 100 Feet Road, Indiranagar, Bengaluru"
                        value={formData.gymLocation}
                        onChange={(e) => setFormData({ ...formData, gymLocation: e.target.value })}
                        style={{ fontSize: '12px', height: '36px', borderColor: 'rgba(6, 182, 212, 0.4)' }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Plan Tier Selection */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                <label className="form-label" style={{ fontSize: '11px', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>Select Membership Plan Tier *</span>
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 500 }}>
                    ({availablePlans.length} active tiers)
                  </span>
                </label>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowManageForm(true);
                      document.getElementById('admin-manage-fees-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="btn btn-xs btn-outline"
                    style={{ gap: '5px', fontSize: '11px', padding: '4px 10px', borderColor: 'rgba(34, 197, 94, 0.4)', color: 'var(--primary)' }}
                  >
                    <Edit3 size={12} /> Edit / Manage Fees
                  </button>
                )}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px' }}>
                {availablePlans.map(plan => {
                  const isSelected = formData.planId === plan.id;
                  return (
                    <div
                      key={plan.id}
                      onClick={() => handlePlanSelect(plan)}
                      style={{
                        padding: '12px',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                        background: isSelected ? 'rgba(34, 197, 94, 0.08)' : 'var(--bg-card)',
                        transition: 'all 0.2s ease',
                        position: 'relative'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '10px', color: isSelected ? 'var(--primary)' : 'var(--text-muted)', fontWeight: 800 }}>
                          {plan.tag || 'Standard'}
                        </span>
                        {isSelected && <Check size={14} color="var(--primary)" />}
                      </div>
                      <div style={{ fontSize: '13px', fontWeight: 700, marginTop: '6px', color: 'var(--text-primary)' }}>
                        {plan.name}
                      </div>
                      <div style={{ fontSize: '15px', fontWeight: 800, marginTop: '4px', color: '#22c55e' }}>
                        ₹{Number(plan.amount).toLocaleString('en-IN')}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {plan.durationDays} {plan.durationDays === 1 ? 'Day' : 'Days'} Access
                      </div>
                      {plan.description && (
                        <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: 1.35 }}>
                          {plan.description}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              {availablePlans.length === 0 && (
                <div style={{ padding: '16px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', border: '1px dashed var(--border-color)', borderRadius: '10px', marginTop: '8px' }}>
                  No active membership plans available right now.
                </div>
              )}
            </div>

            {/* Trainer Assignment */}
            <div>
              <label className="form-label" style={{ fontSize: '11px', fontWeight: 700 }}>
                Preferred Trainer / Coach
              </label>
              <select
                className="form-input"
                value={formData.preferredTrainer}
                onChange={(e) => setFormData({ ...formData, preferredTrainer: e.target.value })}
                style={{ fontSize: '13px', height: '40px' }}
              >
                {trainers.map((tr, idx) => (
                  <option key={idx} value={tr}>
                    {tr}
                  </option>
                ))}
              </select>
            </div>

            {/* Special Notes / Health Conditions */}
            <div>
              <label className="form-label" style={{ fontSize: '11px', fontWeight: 700 }}>
                Special Notes / Health Goals (Optional)
              </label>
              <textarea
                rows={2}
                className="form-input"
                placeholder="e.g. Focus on strength training, recovering from mild knee strain..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                style={{ fontSize: '12px', resize: 'vertical' }}
              />
            </div>

            {/* Payment Method Selection & Order Summary */}
            <div style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label" style={{ fontSize: '11px', fontWeight: 700, margin: 0 }}>
                  Select Payment Method *
                </label>
                <span style={{ fontSize: '13px', fontWeight: 900, color: '#22c55e' }}>
                  Final Fee: ₹{Number(formData.amount || 0).toLocaleString('en-IN')} ({formData.durationDays} Days)
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => { setPaymentMethod('cash'); setPaymentError(''); }}
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    border: paymentMethod === 'cash' ? '2px solid var(--amber)' : '1px solid var(--border-color)',
                    background: paymentMethod === 'cash' ? 'rgba(245, 158, 11, 0.12)' : 'var(--bg-card)',
                    color: 'var(--text-primary)',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, fontSize: '12px', color: paymentMethod === 'cash' ? 'var(--amber)' : 'var(--text-primary)' }}>
                    <Banknote size={15} /> Cash Payment
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '3px' }}>
                    Pay ₹{Number(formData.amount || 0).toLocaleString('en-IN')} at gym reception; admin confirms receipt
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => { setPaymentMethod('online'); setPaymentError(''); }}
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    border: paymentMethod === 'online' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    background: paymentMethod === 'online' ? 'rgba(34, 197, 94, 0.12)' : 'var(--bg-card)',
                    color: 'var(--text-primary)',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, fontSize: '12px', color: paymentMethod === 'online' ? 'var(--primary)' : 'var(--text-primary)' }}>
                    <CreditCard size={15} /> Online Payment (Razorpay)
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '3px' }}>
                    UPI, Debit/Credit Card, Net Banking, Wallets
                  </div>
                </button>
              </div>

              {paymentMethod === 'cash' ? (
                <div style={{ fontSize: '11px', color: '#fbbf24', background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: '8px', padding: '10px' }}>
                  <strong>Cash Payment Policy:</strong> Your application for <b>{formData.gymName || 'Selected Gym'}</b> ({formData.durationDays} Days, ₹{Number(formData.amount || 0).toLocaleString('en-IN')}) will be created as <b>Pending Cash Payment</b>. Payment must be collected and confirmed by the Gym Administrator before your membership verification code is generated.
                </div>
              ) : (
                <div style={{
                  fontSize: '11px',
                  color: gatewayConfig.configured ? 'var(--cyan)' : 'var(--amber)',
                  background: gatewayConfig.configured ? 'rgba(6, 182, 212, 0.08)' : 'rgba(245, 158, 11, 0.08)',
                  border: `1px solid ${gatewayConfig.configured ? 'rgba(6, 182, 212, 0.25)' : 'rgba(245, 158, 11, 0.35)'}`,
                  borderRadius: '8px',
                  padding: '10px'
                }}>
                  {gatewayConfig.configured
                    ? 'Verified Razorpay Checkout: Supports UPI, Debit/Credit Cards, Net Banking, and Wallets. Signature & payment status are verified server-side before generating your code.'
                    : (gatewayConfig.message || 'Razorpay API keys (RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET) are not configured on the backend yet. Configure them in backend/.env for online payments, or choose Cash Payment.')}
                </div>
              )}

              {paymentError && (
                <div style={{ fontSize: '11px', color: 'var(--rose)', background: 'var(--rose-subtle)', border: '1px solid var(--rose)', borderRadius: '8px', padding: '10px' }}>
                  {paymentError}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || (paymentMethod === 'online' && !gatewayConfig.configured)}
              className="btn btn-primary"
              style={{
                marginTop: '8px',
                height: '46px',
                fontSize: '14px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 16px rgba(34, 197, 94, 0.35)'
              }}
            >
              {loading ? (
                <>
                  <RefreshCw size={16} className="spin" />
                  {paymentMethod === 'online' ? 'Processing Razorpay Checkout...' : 'Submitting Cash Application...'}
                </>
              ) : (
                <>
                  {paymentMethod === 'online' ? <CreditCard size={16} /> : <Banknote size={16} />}
                  {paymentMethod === 'online'
                    ? `Pay ₹${Number(formData.amount || 0).toLocaleString('en-IN')} Online via Razorpay`
                    : `Submit Cash Payment Request (₹${Number(formData.amount || 0).toLocaleString('en-IN')})`}
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* History of Submitted Applications */}
      <div className="card" style={{ padding: '20px', borderRadius: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={16} color="var(--primary)" />
            <h3 style={{ fontSize: '15px', fontWeight: 700, margin: 0 }}>
              Submitted Verification Codes & History
            </h3>
            <span className="badge badge-secondary" style={{ fontSize: '10px' }}>
              {applications.length} Records
            </span>
          </div>

          <button
            type="button"
            onClick={loadApplications}
            className="btn btn-sm btn-secondary"
            style={{ fontSize: '11px', gap: '4px' }}
          >
            <RefreshCw size={12} className={fetchingHistory ? 'spin' : ''} />
            Refresh
          </button>
        </div>

        {fetchingHistory ? (
          <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: '12px' }}>
            Loading applications...
          </div>
        ) : applications.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '32px 16px',
            border: '1.5px dashed var(--border-color)',
            borderRadius: '12px',
            color: 'var(--text-secondary)'
          }}>
            <p style={{ margin: '0 0 6px', fontSize: '13px', fontWeight: 600 }}>
              No applications submitted yet.
            </p>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              Fill in the form above to generate your first gym verification code pass.
            </span>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {applications.map(app => {
              const isCurrent = latestCode && latestCode.id === app.id;
              const isActive = app.status === 'Active' || app.status === 'Enrolled';
              return (
                <div
                  key={app.id}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '10px',
                    border: isCurrent ? '1.5px solid var(--primary)' : '1px solid var(--border-color)',
                    background: isCurrent ? 'rgba(34, 197, 94, 0.05)' : 'var(--bg-surface)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '8px',
                      background: isActive ? 'rgba(34, 197, 94, 0.15)' : 'rgba(234, 179, 8, 0.15)',
                      color: isActive ? '#22c55e' : '#eab308',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800
                    }}>
                      {isActive ? <CheckCircle size={18} /> : <Clock size={18} />}
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{
                          fontFamily: 'monospace',
                          fontSize: '14px',
                          fontWeight: 800,
                          color: app.verificationCode ? 'var(--text-primary)' : 'var(--amber)'
                        }}>
                          {app.verificationCode || app.paymentStatus || 'Awaiting Payment'}
                        </span>
                        <span className={`badge ${isActive ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: '10px' }}>
                          {app.membershipStatus || app.status}
                        </span>
                        {app.isCustomGym && (
                          <span className="badge badge-primary" style={{ fontSize: '9px', padding: '1px 5px', gap: '2px', display: 'inline-flex', alignItems: 'center' }}>
                            <Tag size={9} />
                            CUSTOM GYM
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        {app.name} • {app.planName || app.plan} (₹{Number(app.amount || 0).toLocaleString('en-IN')}) • <strong>{app.gymName}</strong>
                        {app.gatewayTransactionId && (
                          <span style={{ color: 'var(--cyan)', marginLeft: '6px', fontFamily: 'monospace', fontSize: '11px' }}>
                            [{app.gatewayTransactionId}]
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                      {new Date(app.createdAt).toLocaleDateString()}
                    </span>
                    {app.verificationCode && (
                      <button
                        type="button"
                        onClick={() => handleCopyCode(app.verificationCode)}
                        className="btn btn-sm btn-secondary"
                        style={{ fontSize: '11px', padding: '5px 10px', gap: '4px' }}
                      >
                        {copiedCode === app.verificationCode ? <Check size={12} color="#22c55e" /> : <Copy size={12} />}
                        {copiedCode === app.verificationCode ? 'Copied' : 'Copy'}
                      </button>
                    )}
                    {isCurrent ? null : (
                      <button
                        type="button"
                        onClick={() => setLatestCode(app)}
                        className="btn btn-sm btn-outline"
                        style={{ fontSize: '11px', padding: '5px 10px' }}
                      >
                        View Pass
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
export default AddGymMemberPage;
