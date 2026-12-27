import React, { useState, useEffect } from 'react';
import { RefreshCw, X, Check, Dumbbell } from 'lucide-react';
import { api } from '../services/api';

export const ReplaceExerciseModal = ({
  exercise,
  dayIndex,
  preferences,
  onReplaced,
  onClose
}) => {
  const [alternatives, setAlternatives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [swappingId, setSwappingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.getExerciseAlternatives({
          exerciseName: exercise?.name,
          targetMuscle: exercise?.targetMuscle || 'Chest',
          availableEquipment: preferences?.availableEquipment,
          injuries: preferences?.injuries,
          fitnessLevel: preferences?.fitnessLevel
        });
        if (active && res.success) {
          setAlternatives(res.alternatives || []);
        }
      } catch (err) {
        if (active) setError(err.message || 'Could not load alternatives.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, [exercise, preferences]);

  const handleSelect = async (alt) => {
    setSwappingId(alt.id);
    setError('');
    try {
      const res = await api.replaceExercise(dayIndex, exercise.id, alt);
      if (res.success && res.plan) {
        onReplaced(res.plan, alt);
      }
    } catch (err) {
      setError(err.message || 'Failed to replace exercise.');
    } finally {
      setSwappingId(null);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(8px)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '540px',
          maxHeight: '85vh',
          overflowY: 'auto',
          background: '#0a0e1a',
          border: '1px solid rgba(245, 158, 11, 0.4)',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}
      >
        <div className="flex-between">
          <div>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#f59e0b', textTransform: 'uppercase' }}>
              Swap Exercise
            </span>
            <h3 style={{ fontSize: '17px', fontWeight: 900, color: '#fff', margin: '2px 0 0' }}>
              Replace: {exercise?.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Replace Exercise"
            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          >
            <X size={18} />
          </button>
        </div>

        {error && (
          <div style={{ padding: '10px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.12)', color: '#fca5a5', fontSize: '12px' }}>
            {error}
          </div>
        )}

        {loading ? (
          <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
            Finding equipment &amp; injury-safe alternatives...
          </div>
        ) : alternatives.length === 0 ? (
          <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
            No alternative exercises found for this muscle group.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {alternatives.map((alt) => (
              <div
                key={alt.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <img
                    src={alt.imageUrl || '/exercises/fallback.svg'}
                    alt={alt.name}
                    style={{ width: '56px', height: '42px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
                    onError={(e) => { e.target.src = '/exercises/fallback.svg'; }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#fff', margin: 0 }}>{alt.name}</h4>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <span style={{ color: '#fbbf24', fontWeight: 700 }}>{alt.sets} × {alt.reps}</span>
                      <span>•</span>
                      <span><Dumbbell size={10} style={{ display: 'inline', marginRight: '3px' }} />{alt.equipment}</span>
                      <span>•</span>
                      <span>{alt.difficulty}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={swappingId === alt.id}
                  onClick={() => handleSelect(alt)}
                  className="btn btn-sm btn-primary"
                  style={{
                    background: '#f59e0b',
                    color: '#080c14',
                    fontWeight: 800,
                    fontSize: '11px',
                    padding: '7px 12px',
                    flexShrink: 0,
                    gap: '4px'
                  }}
                >
                  {swappingId === alt.id ? <RefreshCw size={12} className="spin" /> : <Check size={12} />}
                  <span>{swappingId === alt.id ? 'Swapping...' : 'Use This'}</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
