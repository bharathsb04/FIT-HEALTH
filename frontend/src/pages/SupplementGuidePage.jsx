import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useFitness } from '../contexts/FitnessContext';
import { Header } from '../components/Header';
import { SupplementProductImage } from '../components/SupplementProductImage';
import { SupplementDetailModal } from '../components/SupplementDetailModal';
import { resolveSupplementProduct } from '../data/supplementProductMapping';
import {
  Sparkles,
  Search,
  ShieldAlert,
  Clock,
  CheckCircle,
  HelpCircle,
  Info,
  ChevronDown,
  ChevronUp,
  ShoppingCart,
  ExternalLink,
  Star,
  Award,
  Flame,
  ShieldCheck,
  Check,
  Tag,
  Zap,
  TrendingUp,
  Package,
  Layers,
  ArrowRight,
  Filter,
  CheckCircle2,
  Share2,
  Heart,
  X,
  Plus,
  Minus,
  Trash2,
  Eye,
  Utensils
} from 'lucide-react';

export const SupplementGuidePage = () => {
  const { showToast, triggerRefresh } = useFitness();
  const [supplements, setSupplements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [sortBy, setSortBy] = useState('popular'); // 'popular' | 'rating' | 'price_asc' | 'price_desc'
  const [expandedId, setExpandedId] = useState(null);
  const [detailSupplement, setDetailSupplement] = useState(null);
  const [drawerMode, setDrawerMode] = useState(null); // null | 'cart' | 'wishlist'
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [recSummary, setRecSummary] = useState(null);
  const [nutritionRemaining, setNutritionRemaining] = useState(null);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fit_health_recent_supplements') || '[]');
    } catch (_) {
      return [];
    }
  });

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [supRes, recRes, wishRes, cartRes] = await Promise.allSettled([
          api.getSupplements(),
          api.getSupplementRecommendations(),
          api.getSupplementWishlist(),
          api.getSupplementCart()
        ]);
        if (supRes.status === 'fulfilled' && supRes.value?.success) {
          setSupplements((supRes.value.supplements || []).map(resolveSupplementProduct));
        }
        if (recRes.status === 'fulfilled' && recRes.value?.success) {
          setRecommendations((recRes.value.recommendations || []).map(resolveSupplementProduct));
          setRecSummary(recRes.value.profileSummary || null);
          if (recRes.value.profileSummary) {
            setNutritionRemaining({
              calories: recRes.value.profileSummary.remainingCalories,
              protein: recRes.value.profileSummary.remainingProtein
            });
          }
        }
        if (wishRes.status === 'fulfilled' && wishRes.value?.success) {
          setWishlist(wishRes.value.wishlist || []);
        }
        if (cartRes.status === 'fulfilled' && cartRes.value?.success) {
          setCart(cartRes.value.cart || []);
        }
      } catch (err) {
        showToast('Could not load supplements', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleOpenDetail = (sup) => {
    setDetailSupplement(sup);
    setRecentlyViewedIds(prev => {
      const next = [sup.id, ...prev.filter(id => id !== sup.id)].slice(0, 6);
      try {
        localStorage.setItem('fit_health_recent_supplements', JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  };

  const handleToggleWishlist = async (supplementId) => {
    try {
      const res = await api.toggleSupplementWishlist(supplementId);
      if (res.success) {
        setWishlist(res.wishlist || []);
        showToast(res.added ? 'Added to Wishlist ❤️' : 'Removed from Wishlist', 'info');
      }
    } catch (err) {
      showToast(err.message || 'Please log in to save wishlist items', 'error');
    }
  };

  const handleUpdateCart = async (supplementId, action = 'add', quantity = 1) => {
    try {
      const res = await api.updateSupplementCart(supplementId, action, quantity);
      if (res.success) {
        setCart(res.cart || []);
        if (action === 'add') showToast('Added to Shopping Cart 🛒', 'success');
      }
    } catch (err) {
      showToast(err.message || 'Please log in to use shopping cart', 'error');
    }
  };

  const handleLogNutrition = async (sup) => {
    try {
      const res = await api.logSupplementNutrition(sup.id, 1, false);
      if (res.success) {
        setNutritionRemaining(res.remaining);
        showToast(res.message, 'success');
        triggerRefresh();
      }
    } catch (err) {
      if (err.message && err.message.includes('already logged')) {
        if (window.confirm(`${err.message}\n\nLog another serving anyway?`)) {
          const forced = await api.logSupplementNutrition(sup.id, 1, true);
          if (forced.success) {
            setNutritionRemaining(forced.remaining);
            showToast(forced.message, 'success');
            triggerRefresh();
          }
        }
      } else {
        showToast(err.message || 'Could not log supplement to nutrition', 'error');
      }
    }
  };

  const handleBuyClick = (e, storeName, url, productName) => {
    e.stopPropagation();
    showToast(`Redirecting to ${storeName} for ${productName}...`, 'info');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const filtered = supplements
    .filter(sup => {
      const q = search.toLowerCase();
      const matchesSearch =
        !search ||
        sup.name.toLowerCase().includes(q) ||
        (sup.brand && sup.brand.toLowerCase().includes(q)) ||
        sup.purpose.toLowerCase().includes(q) ||
        (sup.category && sup.category.toLowerCase().includes(q)) ||
        (sup.tagline && sup.tagline.toLowerCase().includes(q));

      const matchesCat = (() => {
        if (selectedCategory === 'all') return true;
        const sc = (sup.category || '').toLowerCase();
        const sn = (sup.name || '').toLowerCase();
        if (selectedCategory === 'Whey Protein') return sc.includes('protein') && !sc.includes('gainer');
        if (selectedCategory === 'BCAA' || selectedCategory === 'BCAA & Amino Acids') return sn.includes('bcaa') || sn.includes('amino');
        if (selectedCategory === 'Mass Gainer') return sc.includes('gainer') || sn.includes('gainer');
        if (selectedCategory === 'Fish Oil' || selectedCategory === 'Fish Oil & Omega-3') return sn.includes('omega') || sn.includes('fish oil');
        if (selectedCategory === 'Creatine') return sc.includes('creatine') || sn.includes('creatine') || sc.includes('strength');
        if (selectedCategory === 'Pre-Workout') return sc.includes('pre-workout') || sn.includes('pre-workout') || sn.includes('karnage') || sn.includes('c4');
        if (selectedCategory === 'Vitamins') return sc.includes('micro') || sn.includes('multivitamin') || sn.includes('zma') || sn.includes('vitamin');
        if (selectedCategory === 'Other Supplements') {
          return !sc.includes('protein') && !sc.includes('gainer') && !sn.includes('bcaa') && !sn.includes('omega') && !sn.includes('fish oil');
        }
        if (selectedCategory === 'Butter') return sc.includes('butter') || sn.includes('peanut') || sn.includes('butter');
        if (selectedCategory === 'Grains') return sc.includes('grain') || sn.includes('oat') || sn.includes('muesli');
        return sc.includes(selectedCategory.toLowerCase());
      })();

      const matchesBrand = (() => {
        if (selectedBrand === 'all') return true;
        const b = (sup.brand || '').toLowerCase();
        const code = (sup.brandCode || '').toUpperCase();
        if (selectedBrand === 'BM') return code === 'BM' || b.includes('bigmuscles');
        if (selectedBrand === 'MB') return code === 'MB' || b.includes('muscleblaze');
        if (selectedBrand === 'ON') return code === 'ON' || b.includes('optimum nutrition');
        if (selectedBrand === 'Nutrabay') {
          return b.includes('nutrabay') || (sup.buyLinks || []).some(l => (l.store || '').toLowerCase().includes('nutrabay'));
        }
        if (selectedBrand === 'Other') {
          return !b.includes('bigmuscles') && !b.includes('muscleblaze') && !b.includes('optimum nutrition');
        }
        return b.includes(selectedBrand.toLowerCase());
      })();

      return matchesSearch && matchesCat && matchesBrand;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (sortBy === 'price_asc') return (a.price || 0) - (b.price || 0);
      if (sortBy === 'price_desc') return (b.price || 0) - (a.price || 0);
      return (b.reviewsCount || 0) - (a.reviewsCount || 0);
    });

  const cartItemsCount = cart.reduce((acc, c) => acc + (c.quantity || 1), 0);
  const recentlyViewed = recentlyViewedIds
    .map(id => supplements.find(s => s.id === id))
    .filter(Boolean);

  return (
    <div style={{ minHeight: '100%' }}>
      <Header
        title="FIT HEALTH SUPPLEMENT STORE"
        subtitle="Verified brands, genuine pack photos, personalized stacks & nutrition tracking"
      />

      <div className="page-container" style={{ padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Top Hero Banner with Neon Yellow/Orange Theme + Cart & Wishlist */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.96) 0%, rgba(8, 12, 20, 0.98) 60%, rgba(245, 158, 11, 0.14) 100%)',
          border: '1px solid rgba(245, 158, 11, 0.45)',
          borderRadius: '16px',
          padding: '18px 20px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
          boxShadow: '0 10px 30px rgba(245, 158, 11, 0.12)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '46px', height: '46px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #f59e0b, #f97316)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#080c14', flexShrink: 0
            }}>
              <ShoppingCart size={24} strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{
                  background: 'rgba(245, 158, 11, 0.18)',
                  border: '1px solid rgba(245, 158, 11, 0.4)',
                  color: '#fbbf24',
                  fontSize: '10px',
                  fontWeight: 900,
                  padding: '2px 8px',
                  borderRadius: '12px'
                }}>
                  FIT HEALTH SUPPLEMENT STORE
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Official Retailers &bull; Lab Tested &bull; Direct INR Pricing
                </span>
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 900, margin: '3px 0 0', color: '#ffffff' }}>
                Genuine Supplements &amp; Personalized Stacks
              </h3>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
                Featuring BigMuscles (BM), MuscleBlaze (MB), Optimum Nutrition (ON), Nutrabay &amp; verified partners.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setDrawerMode('wishlist')}
              className="btn btn-sm btn-outline"
              style={{
                borderColor: 'rgba(244, 63, 94, 0.45)',
                color: '#fda4af',
                gap: '6px',
                fontWeight: 800,
                fontSize: '12px'
              }}
            >
              <Heart size={14} fill={wishlist.length > 0 ? '#fb7185' : 'none'} color="#fb7185" />
              <span>Wishlist ({wishlist.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerMode('cart')}
              className="btn btn-sm btn-primary"
              style={{
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                color: '#080c14',
                gap: '6px',
                fontWeight: 900,
                fontSize: '12px'
              }}
            >
              <ShoppingCart size={14} />
              <span>Cart ({cartItemsCount})</span>
            </button>
          </div>
        </div>

        {/* Personalized Supplement Recommendations Strip */}
        {recommendations.length > 0 && (
          <div style={{
            background: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            borderRadius: '14px',
            padding: '14px 16px'
          }}>
            <div className="flex-between" style={{ flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={16} color="#f59e0b" />
                <span style={{ fontSize: '13px', fontWeight: 900, color: '#fde68a' }}>
                  PERSONALIZED FOR YOU &bull; {recSummary?.goalHeadline}
                </span>
              </div>
              {nutritionRemaining && (
                <span style={{ fontSize: '11px', color: '#6ee7b7', fontWeight: 700 }}>
                  Today&apos;s Remaining Target: {Math.round(nutritionRemaining.protein)}g Protein &bull; {Math.round(nutritionRemaining.calories)} kcal
                </span>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px' }}>
              {recommendations.map((rec) => (
                <div
                  key={`rec_${rec.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    cursor: 'pointer'
                  }}
                  onClick={() => handleOpenDetail(rec)}
                >
                  <img
                    src={rec.imageUrl}
                    alt={rec.name}
                    style={{ width: '52px', height: '52px', objectFit: 'contain', borderRadius: '8px', background: '#fff', padding: '2px', flexShrink: 0 }}
                  />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: '12px', fontWeight: 800, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {rec.name}
                    </div>
                    <div style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 700 }}>
                      {rec.inrPrice} &bull; {rec.brand}
                    </div>
                    <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px', lineHeight: 1.3 }}>
                      {rec.recommendationReason}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Top Quick Brand Selector Strip */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '4px',
          scrollbarWidth: 'none'
        }}>
          <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            🏷️ Top Brands:
          </span>
          {[
            { id: 'all', label: 'All Brands (16)' },
            { id: 'Optimum Nutrition', label: 'Optimum Nutrition' },
            { id: 'MuscleBlaze', label: 'MuscleBlaze' },
            { id: 'Dymatize', label: 'Dymatize' },
            { id: 'MyProtein', label: 'MyProtein' },
            { id: 'Pintola', label: 'Pintola PB' },
            { id: 'MyFitness', label: 'MyFitness PB' },
            { id: 'Quaker', label: 'Quaker Oats' },
            { id: 'Fast&Up', label: 'Fast&Up' },
            { id: 'Cellucor', label: 'Cellucor C4' },
            { id: 'MuscleTech', label: 'MuscleTech' },
            { id: 'Scivation', label: 'Scivation XTEND' }
          ].map(b => (
            <button
              key={b.id}
              onClick={() => setSelectedBrand(b.id)}
              style={{
                padding: '5px 12px',
                borderRadius: '20px',
                border: selectedBrand === b.id ? '1px solid var(--cyan)' : '1px solid var(--border-color)',
                background: selectedBrand === b.id ? 'rgba(6, 182, 212, 0.18)' : 'var(--bg-surface)',
                color: selectedBrand === b.id ? 'var(--cyan)' : 'var(--text-secondary)',
                fontSize: '11px',
                fontWeight: selectedBrand === b.id ? 800 : 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease'
              }}
            >
              {b.label}
            </button>
          ))}
        </div>

        {/* Responsive Layout */}
        <div className="laptop-sidebar-layout">
          {/* Left Column: Filter Controls & Disclaimer */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'sticky', top: '74px' }}>
            {/* Search Input */}
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Search supplements, brands (e.g. Pintola, Oats, Whey)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ paddingLeft: '38px', height: '44px', fontSize: '13px' }}
              />
              <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  style={{
                    position: 'absolute', right: '12px', top: '13px',
                    background: 'none', border: 'none', color: 'var(--text-muted)',
                    cursor: 'pointer', fontSize: '12px', fontWeight: 800
                  }}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Category Filter Card */}
            <div className="card" style={{ padding: '16px' }}>
              <div className="flex-between" style={{ marginBottom: '10px' }}>
                <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--text-primary)', textTransform: 'uppercase' }}>
                  🏷️ Categories
                </span>
                <span style={{ fontSize: '11px', color: 'var(--primary)', fontWeight: 700 }}>
                  {filtered.length} items
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {[
                  { id: 'all', label: 'All Supplements', icon: '✨' },
                  { id: 'Whey Protein', label: 'Whey Protein', icon: '🥛' },
                  { id: 'BCAA', label: 'BCAA', icon: '🔥' },
                  { id: 'Fish Oil', label: 'Fish Oil', icon: '🌿' },
                  { id: 'Mass Gainer', label: 'Mass Gainer', icon: '💪' },
                  { id: 'Creatine', label: 'Creatine', icon: '⚡' },
                  { id: 'Pre-Workout', label: 'Pre-Workout', icon: '🚀' },
                  { id: 'Vitamins', label: 'Vitamins', icon: '💊' }
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '10px',
                      border: selectedCategory === cat.id ? '1px solid var(--primary)' : '1px solid transparent',
                      background: selectedCategory === cat.id ? 'rgba(16,185,129,0.15)' : 'var(--bg-surface)',
                      color: selectedCategory === cat.id ? 'var(--primary)' : 'var(--text-secondary)',
                      fontSize: '12px',
                      fontWeight: selectedCategory === cat.id ? 800 : 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <span>{cat.icon} {cat.label}</span>
                    {selectedCategory === cat.id && <Check size={14} color="var(--primary)" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Dedicated Brand Filter Card */}
            <div className="card" style={{ padding: '16px' }}>
              <div className="flex-between" style={{ marginBottom: '10px' }}>
                <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--text-primary)', textTransform: 'uppercase' }}>
                  🏆 Brands & Makers
                </span>
                {selectedBrand !== 'all' && (
                  <button
                    onClick={() => setSelectedBrand('all')}
                    style={{
                      background: 'none', border: 'none', color: 'var(--cyan)',
                      fontSize: '11px', fontWeight: 800, cursor: 'pointer', textDecoration: 'underline'
                    }}
                  >
                    Clear Filter
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {[
                  { id: 'all', label: 'All Brands' },
                  { id: 'BM', label: 'BM (BigMuscles)' },
                  { id: 'MB', label: 'MB (MuscleBlaze)' },
                  { id: 'ON', label: 'ON (Optimum Nutrition)' },
                  { id: 'Nutrabay', label: 'Nutrabay' },
                  { id: 'Other', label: 'Other Brands' }
                ].map(b => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBrand(b.id)}
                    style={{
                      padding: '5px 9px',
                      borderRadius: '8px',
                      border: selectedBrand === b.id ? '1px solid var(--cyan)' : '1px solid var(--border-color)',
                      background: selectedBrand === b.id ? 'rgba(6, 182, 212, 0.18)' : 'var(--bg-surface)',
                      color: selectedBrand === b.id ? 'var(--cyan)' : 'var(--text-secondary)',
                      fontSize: '11px',
                      fontWeight: selectedBrand === b.id ? 800 : 600,
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Filter Card */}
            <div className="card" style={{ padding: '14px' }}>
              <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--text-primary)', display: 'block', marginBottom: '8px' }}>
                📊 Sort By
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                {[
                  { id: 'popular', label: 'Most Popular' },
                  { id: 'rating', label: 'Highest Rated' },
                  { id: 'price_asc', label: 'Price: Low-High' },
                  { id: 'price_desc', label: 'Price: High-Low' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => setSortBy(opt.id)}
                    style={{
                      padding: '6px 8px',
                      borderRadius: '8px',
                      border: sortBy === opt.id ? '1px solid var(--cyan)' : '1px solid var(--border-color)',
                      background: sortBy === opt.id ? 'rgba(6,182,212,0.15)' : 'transparent',
                      color: sortBy === opt.id ? 'var(--cyan)' : 'var(--text-muted)',
                      fontSize: '11px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Daily Recommended Essentials Stack */}
            <div className="card" style={{
              padding: '14px',
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(16, 185, 129, 0.06) 100%)',
              border: '1px solid rgba(59, 130, 246, 0.25)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <Award size={15} color="var(--cyan)" />
                <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--cyan)', textTransform: 'uppercase' }}>
                  Recommended Daily Foundation Stack
                </span>
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <li><b>1. Whey Protein</b>: 1-2 scoops post-workout</li>
                <li><b>2. Creatine Monohydrate</b>: 5g daily (anytime)</li>
                <li><b>3. Omega-3 Fish Oil</b>: 1000mg EPA/DHA with meals</li>
                <li><b>4. Multivitamin & ZMA</b>: Morning / Bedtime</li>
              </ul>
            </div>

            {/* Mandatory Safety Notice Card */}
            <div
              className="card"
              style={{
                background: 'rgba(245, 158, 11, 0.08)',
                borderColor: 'rgba(245, 158, 11, 0.3)',
                padding: '14px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px'
              }}
            >
              <ShieldAlert size={18} color="var(--amber)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.4, margin: 0 }}>
                <b>Educational Guidance Only</b>: Supplements complement whole-food nutrition. Review with a medical doctor or registered dietician prior to beginning any high-dose protocol.
              </p>
            </div>
          </div>

          {/* Right Column: Supplement Cards List with Images & Shopping Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="flex-between">
              <span style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-primary)' }}>
                Showing {filtered.length} Evidence-Based Supplements
              </span>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                Prices updated daily from verified merchant feeds
              </span>
            </div>

            {loading ? (
              <div className="card" style={{ padding: '36px', textAlign: 'center', color: 'var(--text-muted)' }}>
                <div className="spinner" style={{ margin: '0 auto 12px' }} />
                <span>Loading verified supplement catalog & shopping links...</span>
              </div>
            ) : filtered.length === 0 ? (
              <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
                  No supplements matched your search "<b>{search}</b>". Try another search term.
                </p>
                <button
                  onClick={() => { setSearch(''); setSelectedCategory('all'); setSelectedBrand('all'); }}
                  className="btn btn-sm btn-primary"
                  style={{ marginTop: '10px' }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filtered.map(sup => {
                const isExpanded = expandedId === sup.id;
                const buyLinks = sup.buyLinks || [];

                return (
                  <div
                    key={sup.id}
                    className="card"
                    style={{
                      padding: '18px',
                      borderColor: isExpanded ? 'var(--primary)' : 'var(--border-color)',
                      transition: 'all 0.2s ease',
                      boxShadow: isExpanded ? '0 8px 28px rgba(16,185,129,0.12)' : 'none'
                    }}
                  >
                    {/* Top Product Header Row */}
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                      {/* High Resolution Product Thumbnail with object-fit: contain */}
                      <div onClick={() => handleOpenDetail(sup)} style={{ cursor: 'pointer' }} title="Click to view product details">
                        <SupplementProductImage
                          src={sup.imageUrl || sup.image}
                          fallbackSrc={sup.fallbackImage}
                          alt={sup.name}
                          discount={sup.discount}
                          size={108}
                        />
                      </div>

                      {/* Title, Brand, Rating & Tagline */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                          <span className="badge badge-fitness" style={{ fontSize: '10px' }}>
                            {sup.category}
                          </span>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#f59e0b', fontWeight: 800 }}>
                            <Star size={13} fill="#f59e0b" color="#f59e0b" />
                            <span>{sup.rating || 4.8}</span>
                            <span style={{ color: 'var(--text-muted)', fontSize: '10px' }}>
                              ({(sup.reviewsCount || 1200).toLocaleString()})
                            </span>
                          </div>
                        </div>

                        <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '4px 0 2px', color: 'var(--text-primary)' }}>
                          {sup.name}
                        </h3>

                        {sup.brand && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                            {(sup.brandCode === 'BM' || sup.brandCode === 'MB') && (
                              <span style={{
                                padding: '2px 7px',
                                borderRadius: '6px',
                                background: sup.brandCode === 'BM' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'linear-gradient(135deg, #f97316, #ea580c)',
                                color: '#080c14',
                                fontSize: '10px',
                                fontWeight: 900,
                                letterSpacing: '0.5px'
                              }}>
                                {sup.brandCode}
                              </span>
                            )}
                            <span style={{ fontSize: '11px', color: 'var(--cyan)', fontWeight: 700 }}>
                              🏷️ {sup.brand}
                            </span>
                            {sup.weight && (
                              <span style={{
                                fontSize: '10px',
                                padding: '2px 7px',
                                borderRadius: '6px',
                                background: 'rgba(255,255,255,0.06)',
                                color: 'var(--text-primary)',
                                fontWeight: 700
                              }}>
                                📦 {sup.weight}
                              </span>
                            )}
                          </div>
                        )}

                        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
                          {sup.tagline}
                        </p>

                        {sup.nutritionFacts && (
                          <div style={{
                            marginTop: '6px',
                            padding: '5px 8px',
                            borderRadius: '6px',
                            background: 'rgba(16, 185, 129, 0.08)',
                            border: '1px solid rgba(16, 185, 129, 0.2)',
                            fontSize: '11px',
                            color: '#6ee7b7',
                            fontWeight: 600
                          }}>
                            🧪 {sup.nutritionFacts}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Price & Specs Banner */}
                    <div style={{
                      marginTop: '12px',
                      background: 'var(--bg-surface)',
                      borderRadius: '10px',
                      padding: '10px 14px',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      border: '1px solid var(--border-color)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <div>
                          <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block', fontWeight: 700 }}>
                            BEST ONLINE PRICE
                          </span>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                            <span style={{ fontSize: '17px', fontWeight: 900, color: 'var(--primary)' }}>
                              {sup.inrPrice || `₹${sup.price || '1,299'}`}
                            </span>
                            {sup.originalInrPrice && (
                              <span style={{ fontSize: '11px', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                                {sup.originalInrPrice}
                              </span>
                            )}
                          </div>
                        </div>

                        <div style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '12px' }}>
                          <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block', fontWeight: 700 }}>
                            TYPICAL DOSAGE
                          </span>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {sup.commonUsage ? sup.commonUsage.split('.')[0] : '1 serving daily'}
                          </span>
                        </div>

                        <div style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '12px' }}>
                          <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block', fontWeight: 700 }}>
                            OPTIMAL TIMING
                          </span>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--cyan)' }}>
                            {sup.timing}
                          </span>
                        </div>
                      </div>

                      {/* Certifications Badge Pills */}
                      {sup.certifications && (
                        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                          {sup.certifications.map((cert, ci) => (
                            <span
                              key={ci}
                              style={{
                                background: 'rgba(16, 185, 129, 0.1)',
                                border: '1px solid rgba(16, 185, 129, 0.3)',
                                color: '#34d399',
                                borderRadius: '6px',
                                padding: '3px 7px',
                                fontSize: '10px',
                                fontWeight: 800
                              }}
                            >
                              ✓ {cert}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* ══════════════════════════════════════════════════
                       LIVE SHOPPING LINKS ROW (AMAZON, CULTSTORE, ETC.)
                       ══════════════════════════════════════════════════ */}
                    <div style={{
                      marginTop: '12px',
                      paddingTop: '12px',
                      borderTop: '1px solid var(--border-color)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px'
                    }}>
                      <div>
                        <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
                          🛒 Shop Online & Compare Stores:
                        </span>
                        
                        {/* Store Shopping Buttons Grid */}
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {buyLinks.length > 0 ? (
                            buyLinks.map((link, li) => (
                              <a
                                key={li}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => handleBuyClick(e, link.store, link.url, sup.name)}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  padding: '7px 12px',
                                  borderRadius: '9px',
                                  background: link.store === 'BigMuscles Official'
                                    ? 'linear-gradient(135deg, #f59e0b, #b45309)'
                                    : link.store === 'MuscleBlaze Official'
                                    ? 'linear-gradient(135deg, #f97316, #c2410c)'
                                    : link.store === 'Amazon'
                                    ? 'linear-gradient(135deg, #f59e0b, #d97706)'
                                    : link.store === 'Cultstore'
                                    ? 'linear-gradient(135deg, #f97316, #ea580c)'
                                    : link.store === 'MyProtein'
                                    ? 'linear-gradient(135deg, #0284c7, #0369a1)'
                                    : link.store === 'iHerb'
                                    ? 'linear-gradient(135deg, #16a34a, #15803d)'
                                    : link.store === 'Nutrabay'
                                    ? 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
                                    : link.store === 'Flipkart'
                                    ? 'linear-gradient(135deg, #2563eb, #1d4ed8)'
                                    : 'var(--bg-surface)',
                                  color: '#ffffff',
                                  border: 'none',
                                  fontSize: '11px',
                                  fontWeight: 800,
                                  textDecoration: 'none',
                                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                                  transition: 'transform 0.15s ease',
                                  cursor: 'pointer'
                                }}
                              >
                                <span>Buy on {link.store}</span>
                                <span style={{ opacity: 0.9, fontSize: '10px', background: 'rgba(0,0,0,0.25)', padding: '1px 5px', borderRadius: '4px' }}>
                                  {link.inrPrice || link.price}
                                </span>
                                <ExternalLink size={12} />
                              </a>
                            ))
                          ) : (
                            <a
                              href={`https://www.amazon.in/s?k=${encodeURIComponent(sup.name)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => handleBuyClick(e, 'Amazon', `https://www.amazon.in/s?k=${encodeURIComponent(sup.name)}`, sup.name)}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '7px 12px',
                                borderRadius: '9px',
                                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                                color: '#ffffff',
                                fontSize: '11px',
                                fontWeight: 800,
                                textDecoration: 'none'
                              }}
                            >
                              <span>Buy on Amazon</span>
                              <ExternalLink size={12} />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Expand Details, View Details, Cart & Wishlist Buttons */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          onClick={() => handleToggleWishlist(sup.id)}
                          aria-label="Toggle wishlist"
                          className="btn btn-sm btn-outline"
                          style={{
                            padding: '6px 10px',
                            borderRadius: '8px',
                            borderColor: wishlist.includes(sup.id) ? '#f43f5e' : 'var(--border-color)',
                            color: wishlist.includes(sup.id) ? '#fb7185' : 'var(--text-muted)'
                          }}
                        >
                          <Heart size={14} fill={wishlist.includes(sup.id) ? '#fb7185' : 'none'} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleUpdateCart(sup.id, 'add', 1)}
                          className="btn btn-sm btn-outline"
                          style={{
                            fontSize: '11px',
                            padding: '6px 12px',
                            borderRadius: '8px',
                            borderColor: 'rgba(245, 158, 11, 0.45)',
                            color: '#fbbf24',
                            gap: '5px'
                          }}
                        >
                          <ShoppingCart size={13} />
                          <span>Add to Cart</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleOpenDetail(sup)}
                          className="btn btn-sm btn-primary"
                          style={{
                            fontSize: '11px',
                            padding: '6px 12px',
                            borderRadius: '8px',
                            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                            color: '#080c14',
                            fontWeight: 800,
                            gap: '5px'
                          }}
                        >
                          <Eye size={13} />
                          <span>View Details</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : sup.id)}
                          className="btn btn-sm btn-outline"
                          style={{
                            fontSize: '11px',
                            padding: '6px 10px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            borderRadius: '8px'
                          }}
                        >
                          <span>{isExpanded ? 'Less' : 'Guide'}</span>
                          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                      </div>
                    </div>

                    {/* ══════════════════════════════════════════════════
                       EXPANDED EVIDENCE & STACKING CLINICAL GUIDE
                       ══════════════════════════════════════════════════ */}
                    {isExpanded && (
                      <div style={{
                        marginTop: '16px',
                        paddingTop: '14px',
                        borderTop: '1px dashed var(--border-color)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        fontSize: '12px'
                      }}>
                        {/* Physiological Purpose */}
                        <div style={{ background: 'var(--bg-surface)', padding: '12px', borderRadius: '10px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                            <Zap size={14} color="var(--cyan)" />
                            <h5 style={{ fontWeight: 800, color: 'var(--cyan)', margin: 0, textTransform: 'uppercase', fontSize: '11px' }}>
                              Primary Physiological Mechanism:
                            </h5>
                          </div>
                          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                            {sup.purpose}
                          </p>
                        </div>

                        {/* Stacking & Considerations */}
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: sup.flavorOptions ? '1fr 1fr' : '1fr',
                          gap: '10px'
                        }}>
                          <div style={{ background: 'var(--bg-surface)', padding: '12px', borderRadius: '10px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                              <Info size={14} color="var(--amber)" />
                              <h5 style={{ fontWeight: 800, color: 'var(--amber)', margin: 0, textTransform: 'uppercase', fontSize: '11px' }}>
                                Clinical Considerations & Stacking:
                              </h5>
                            </div>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.4, margin: 0 }}>
                              {sup.considerations}
                            </p>
                          </div>

                          {sup.flavorOptions && (
                            <div style={{ background: 'var(--bg-surface)', padding: '12px', borderRadius: '10px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                                <Package size={14} color="var(--primary)" />
                                <h5 style={{ fontWeight: 800, color: 'var(--primary)', margin: 0, textTransform: 'uppercase', fontSize: '11px' }}>
                                  Popular Flavors & Variants:
                                </h5>
                              </div>
                              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '6px' }}>
                                {sup.flavorOptions.map((flv, fi) => (
                                  <span
                                    key={fi}
                                    style={{
                                      background: 'var(--bg-primary)',
                                      border: '1px solid var(--border-color)',
                                      borderRadius: '6px',
                                      padding: '3px 8px',
                                      fontSize: '10px',
                                      color: 'var(--text-primary)'
                                    }}
                                  >
                                    {flv}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Safety Caution Alert */}
                        <div style={{
                          background: 'rgba(244, 63, 94, 0.08)',
                          border: '1px solid rgba(244, 63, 94, 0.25)',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          color: 'var(--text-secondary)',
                          fontSize: '11px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}>
                          <ShieldAlert size={16} color="var(--rose)" style={{ flexShrink: 0 }} />
                          <div>
                            <b style={{ color: 'var(--rose)' }}>Specific Caution:</b> {sup.safetyDisclaimer}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
        {/* Recently Viewed Strip */}
        {recentlyViewed.length > 0 && (
          <div className="card" style={{ padding: '14px 16px' }}>
            <span style={{ fontSize: '12px', fontWeight: 800, color: '#fbbf24', display: 'block', marginBottom: '10px' }}>
              👁️ RECENTLY VIEWED SUPPLEMENTS
            </span>
            <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
              {recentlyViewed.map((rv) => (
                <button
                  key={`rv_${rv.id}`}
                  type="button"
                  onClick={() => handleOpenDetail(rv)}
                  style={{
                    flex: '0 0 180px',
                    padding: '8px 10px',
                    borderRadius: '10px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-surface)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <img src={rv.imageUrl} alt={rv.name} style={{ width: '36px', height: '36px', objectFit: 'contain', borderRadius: '6px', background: '#fff' }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '11px', fontWeight: 800, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {rv.name}
                    </div>
                    <div style={{ fontSize: '10px', color: '#fbbf24', fontWeight: 700 }}>{rv.inrPrice}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {detailSupplement && (
        <SupplementDetailModal
          supplement={detailSupplement}
          isWishlisted={wishlist.includes(detailSupplement.id)}
          nutritionRemaining={nutritionRemaining}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={(s) => handleUpdateCart(s.id, 'add', 1)}
          onLogNutrition={handleLogNutrition}
          onClose={() => setDetailSupplement(null)}
        />
      )}

      {/* Cart / Wishlist Drawer Modal */}
      {drawerMode && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)',
            zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
          }}
          onClick={() => setDrawerMode(null)}
        >
          <div
            className="card"
            style={{
              width: '100%', maxWidth: '520px', maxHeight: '85vh', overflowY: 'auto',
              background: '#0a0e1a', border: '1px solid rgba(245, 158, 11, 0.4)',
              padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-between">
              <h3 style={{ fontSize: '17px', fontWeight: 900, color: '#fff', margin: 0 }}>
                {drawerMode === 'cart' ? `🛒 Shopping Cart (${cartItemsCount})` : `❤️ Wishlist (${wishlist.length})`}
              </h3>
              <button
                type="button"
                onClick={() => setDrawerMode(null)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            {drawerMode === 'wishlist' ? (
              wishlist.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', textAlign: 'center', padding: '20px 0' }}>
                  Your wishlist is empty. Tap the heart icon on any supplement to save it here.
                </p>
              ) : (
                wishlist.map(id => {
                  const s = supplements.find(item => item.id === id);
                  if (!s) return null;
                  return (
                    <div key={id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', padding: '10px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                        <img src={s.imageUrl} alt={s.name} style={{ width: '44px', height: '44px', objectFit: 'contain', borderRadius: '6px', background: '#fff' }} />
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: '13px', fontWeight: 800, color: '#fff' }}>{s.name}</div>
                          <div style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 700 }}>{s.inrPrice} &bull; {s.brand}</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button type="button" onClick={() => { handleUpdateCart(s.id, 'add', 1); setDrawerMode('cart'); }} className="btn btn-xs btn-primary" style={{ background: '#f59e0b', color: '#080c14', fontWeight: 800 }}>
                          Move to Cart
                        </button>
                        <button type="button" onClick={() => handleToggleWishlist(s.id)} className="btn btn-xs btn-outline" style={{ color: '#fb7185' }}>
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )
            ) : cart.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '13px', textAlign: 'center', padding: '20px 0' }}>
                Your shopping cart is empty. Add supplements to compare &amp; purchase from official retailers.
              </p>
            ) : (
              <>
                {cart.map(ci => {
                  const s = supplements.find(item => item.id === ci.supplementId);
                  if (!s) return null;
                  const firstLink = (s.buyLinks || s.shoppingLinks || [])[0];
                  return (
                    <div key={ci.supplementId} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', padding: '10px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                        <img src={s.imageUrl} alt={s.name} style={{ width: '44px', height: '44px', objectFit: 'contain', borderRadius: '6px', background: '#fff' }} />
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: '13px', fontWeight: 800, color: '#fff' }}>{s.name}</div>
                          <div style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 700 }}>{s.inrPrice} &times; {ci.quantity}</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <button type="button" onClick={() => ci.quantity > 1 ? handleUpdateCart(s.id, 'set', ci.quantity - 1) : handleUpdateCart(s.id, 'remove')} className="btn btn-xs btn-outline"><Minus size={11} /></button>
                        <span style={{ fontSize: '12px', fontWeight: 800, color: '#fff' }}>{ci.quantity}</span>
                        <button type="button" onClick={() => handleUpdateCart(s.id, 'set', ci.quantity + 1)} className="btn btn-xs btn-outline"><Plus size={11} /></button>
                        {firstLink && (
                          <a href={firstLink.url} target="_blank" rel="noopener noreferrer" className="btn btn-xs btn-primary" style={{ background: '#f59e0b', color: '#080c14', fontWeight: 800, textDecoration: 'none', gap: '4px' }}>
                            <span>Buy</span><ExternalLink size={11} />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '10px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Purchases redirect to official verified retailers</span>
                  <button type="button" onClick={() => handleUpdateCart(null, 'clear')} className="btn btn-xs btn-outline" style={{ color: '#fca5a5' }}>
                    Clear Cart
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
