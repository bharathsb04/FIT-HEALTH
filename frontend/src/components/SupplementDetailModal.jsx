import React, { useState } from 'react';
import {
  X, Star, ShieldCheck, ExternalLink, Heart, ShoppingCart,
  Utensils, AlertTriangle, CheckCircle2, Package
} from 'lucide-react';
import { SupplementProductImage } from './SupplementProductImage';

export const SupplementDetailModal = ({
  supplement,
  isWishlisted,
  nutritionRemaining,
  onToggleWishlist,
  onAddToCart,
  onLogNutrition,
  onClose
}) => {
  const [logging, setLogging] = useState(false);

  if (!supplement) return null;

  const macros = supplement.nutritionPerServing || {};
  const buyLinks = supplement.buyLinks || supplement.shoppingLinks || [];

  const handleLogClick = async () => {
    setLogging(true);
    try {
      await onLogNutrition(supplement);
    } finally {
      setLogging(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(8px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
      onClick={onClose}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '680px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'linear-gradient(135deg, #0f172a 0%, #080c14 100%)',
          border: '1px solid rgba(245, 158, 11, 0.45)',
          padding: '22px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex-between" style={{ alignItems: 'flex-start', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <SupplementProductImage
              src={supplement.imageUrl || supplement.image}
              fallbackSrc={supplement.fallbackImage}
              alt={supplement.name}
              discount={supplement.discount}
              size={96}
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                <span style={{
                  padding: '2px 8px', borderRadius: '6px',
                  background: 'rgba(245, 158, 11, 0.18)', color: '#fbbf24',
                  fontSize: '10px', fontWeight: 900
                }}>
                  {supplement.category}
                </span>
                {supplement.weight && (
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700 }}>
                    <Package size={11} style={{ display: 'inline', marginRight: '3px' }} />
                    {supplement.weight}
                  </span>
                )}
              </div>
              <h3 style={{ fontSize: '19px', fontWeight: 900, color: '#ffffff', margin: '4px 0 2px' }}>
                {supplement.name}
              </h3>
              <div style={{ fontSize: '12px', color: 'var(--cyan)', fontWeight: 700 }}>
                {supplement.brand}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px' }}>
                <span style={{ fontSize: '20px', fontWeight: 900, color: '#fbbf24' }}>
                  {supplement.inrPrice || `₹${supplement.price}`}
                </span>
                {supplement.originalInrPrice && (
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                    {supplement.originalInrPrice}
                  </span>
                )}
                <span style={{ fontSize: '12px', color: '#f59e0b', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                  <Star size={13} fill="#f59e0b" color="#f59e0b" />
                  {supplement.rating || 4.8}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Nutrition Facts & Serving Contribution */}
        <div style={{
          background: 'rgba(16, 185, 129, 0.08)',
          border: '1px solid rgba(16, 185, 129, 0.25)',
          borderRadius: '12px',
          padding: '14px'
        }}>
          <div className="flex-between" style={{ flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 800, color: '#6ee7b7' }}>
              🧪 NUTRITION FACTS ({macros.servingSize || '1 serving'})
            </span>
            {nutritionRemaining && (
              <span style={{ fontSize: '11px', color: '#cbd5e1' }}>
                Remaining Today: <strong>{Math.round(nutritionRemaining.protein)}g protein</strong> &bull; <strong>{Math.round(nutritionRemaining.calories)} kcal</strong>
              </span>
            )}
          </div>

          {supplement.nutritionFacts && (
            <p style={{ fontSize: '12px', color: '#e2e8f0', margin: '0 0 10px' }}>
              {supplement.nutritionFacts}
            </p>
          )}

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: '#fff' }}>
              <span>🔥 <b>{macros.calories || 0}</b> kcal</span>
              <span>🥩 <b>{macros.protein || 0}g</b> protein</span>
              <span>🍚 <b>{macros.carbs || 0}g</b> carbs</span>
              <span>🥑 <b>{macros.fat || 0}g</b> fat</span>
            </div>

            <button
              type="button"
              disabled={logging}
              onClick={handleLogClick}
              className="btn btn-sm btn-primary"
              style={{
                background: 'linear-gradient(135deg, #10b981, #059669)',
                color: '#080c14',
                fontWeight: 800,
                fontSize: '12px',
                gap: '6px'
              }}
            >
              <Utensils size={13} />
              <span>{logging ? 'Logging...' : 'Log 1 Serving to Nutrition'}</span>
            </button>
          </div>
        </div>

        {/* Description, Ingredients, Directions, Allergens, Authenticity */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px', fontSize: '12px' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '10px' }}>
            <strong style={{ color: '#fbbf24', display: 'block', marginBottom: '4px' }}>Purpose & Description</strong>
            <span style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{supplement.purpose || supplement.tagline}</span>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '10px' }}>
            <strong style={{ color: '#38bdf8', display: 'block', marginBottom: '4px' }}>Directions & Serving Size</strong>
            <span style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{supplement.commonUsage} ({supplement.timing})</span>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '10px' }}>
            <strong style={{ color: '#fca5a5', display: 'block', marginBottom: '4px' }}>Allergen & Considerations</strong>
            <span style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{supplement.considerations || 'Check product label for dairy, soy, or nut allergens.'}</span>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '10px' }}>
            <strong style={{ color: '#6ee7b7', display: 'block', marginBottom: '4px' }}>
              <ShieldCheck size={13} style={{ display: 'inline', marginRight: '4px' }} />
              Manufacturer & Authenticity
            </strong>
            <span style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {(supplement.certifications || ['Lab Tested', 'Official Brand Store']).join(' • ')}
            </span>
          </div>
        </div>

        {/* Actions: Wishlist, Cart, Official Retailer Links */}
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => onToggleWishlist(supplement.id)}
              className="btn btn-sm btn-outline"
              style={{
                borderColor: isWishlisted ? '#f43f5e' : 'var(--border-color)',
                color: isWishlisted ? '#fb7185' : 'var(--text-secondary)',
                gap: '6px'
              }}
            >
              <Heart size={14} fill={isWishlisted ? '#fb7185' : 'none'} />
              <span>{isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}</span>
            </button>

            <button
              type="button"
              onClick={() => onAddToCart(supplement)}
              className="btn btn-sm btn-primary"
              style={{
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                color: '#080c14',
                fontWeight: 800,
                gap: '6px'
              }}
            >
              <ShoppingCart size={14} />
              <span>Add to Cart</span>
            </button>
          </div>

          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
              VERIFIED RETAILER LINKS (OPENS IN NEW TAB):
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {buyLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    background: 'rgba(245, 158, 11, 0.16)',
                    border: '1px solid rgba(245, 158, 11, 0.4)',
                    color: '#fde68a',
                    fontSize: '12px',
                    fontWeight: 800,
                    textDecoration: 'none'
                  }}
                >
                  <CheckCircle2 size={13} color="#f59e0b" />
                  <span>Buy Now on {link.store} ({link.inrPrice || link.price})</span>
                  <ExternalLink size={12} />
                </a>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-muted)' }}>
            <AlertTriangle size={13} color="#f59e0b" />
            <span>{supplement.safetyDisclaimer || 'Consult a healthcare professional before starting new supplements.'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
