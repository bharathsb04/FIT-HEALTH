import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, X, Check, Sliders, Dumbbell, ShieldAlert } from 'lucide-react';

const MUSCLE_OPTIONS = ['Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Legs', 'Core'];
const GOAL_OPTIONS = ['Muscle Gain', 'Fat Loss', 'Strength', 'Endurance', 'General Fitness'];
const LEVEL_OPTIONS = ['Beginner', 'Intermediate', 'Advanced'];
const EQUIPMENT_OPTIONS = ['Full Gym', 'Dumbbells', 'Home Workout', 'Bodyweight'];
const SPLIT_OPTIONS = ['Auto', '6-Day Classic Split', 'Push / Pull / Legs', 'Upper / Lower', 'Full Body'];
const INTENSITY_OPTIONS = ['Low', 'Moderate', 'High'];
const DURATION_OPTIONS = [30, 45, 60, 75, 90];
const INJURY_CHIPS = ['Shoulder', 'Knee', 'Lower Back', 'Wrist'];

export const CustomizeWorkoutPanel = ({
  initialPreferences,
  user,
  isPersonalized,
  generating,
  onGenerate,
  onClose
}) => {
  const [form, setForm] = useState({
    age: 24,
    gender: 'Unspecified',
    heightCm: 173,
    weightKg: 72,
    fitnessLevel: 'Intermediate',
    fitnessGoal: 'Muscle Gain',
    targetMuscleGroups: ['Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Legs'],
    workoutDaysPerWeek: 5,
    sessionDurationMinutes: 60,
    availableEquipment: 'Full Gym',
    injuries: '',
    preferredSplit: 'Auto',
    desiredIntensity: 'Moderate'
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      age: initialPreferences?.age || user?.age || prev.age,
      gender: initialPreferences?.gender || user?.gender || prev.gender,
      heightCm: initialPreferences?.heightCm || user?.height || prev.heightCm,
      weightKg: initialPreferences?.weightKg || user?.weight || prev.weightKg,
      fitnessLevel: initialPreferences?.fitnessLevel || (
        ['Beginner', 'Intermediate', 'Advanced'].includes(user?.fitnessLevel) ? user.fitnessLevel : prev.fitnessLevel
      ),
      fitnessGoal: initialPreferences?.fitnessGoal || prev.fitnessGoal,
      targetMuscleGroups: initialPreferences?.targetMuscleGroups?.length
        ? initialPreferences.targetMuscleGroups
        : prev.targetMuscleGroups,
      workoutDaysPerWeek: initialPreferences?.workoutDaysPerWeek || prev.workoutDaysPerWeek,
      sessionDurationMinutes: initialPreferences?.sessionDurationMinutes || prev.sessionDurationMinutes,
      availableEquipment: initialPreferences?.availableEquipment || prev.availableEquipment,
      injuries: initialPreferences?.injuries ?? prev.injuries,
      preferredSplit: initialPreferences?.preferredSplit || prev.preferredSplit,
      desiredIntensity: initialPreferences?.desiredIntensity || prev.desiredIntensity
    }));
  }, [initialPreferences, user]);

  const toggleMuscle = (muscle) => {
    setForm((prev) => {
      const exists = prev.targetMuscleGroups.includes(muscle);
      if (exists && prev.targetMuscleGroups.length === 1) return prev;
      return {
        ...prev,
        targetMuscleGroups: exists
          ? prev.targetMuscleGroups.filter((m) => m !== muscle)
          : [...prev.targetMuscleGroups, muscle]
      };
    });
  };

  const toggleInjuryChip = (inj) => {
    setForm((prev) => {
      const lower = (prev.injuries || '').toLowerCase();
      if (lower.includes(inj.toLowerCase())) {
        const cleaned = prev.injuries
          .split(',')
          .map((s) => s.trim())
          .filter((s) => s && s.toLowerCase() !== inj.toLowerCase())
          .join(', ');
        return { ...prev, injuries: cleaned };
      }
      return {
        ...prev,
        injuries: prev.injuries ? `${prev.injuries}, ${inj}` : inj
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card"
      style={{
        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.98), rgba(8, 12, 20, 0.98))',
        border: '1px solid rgba(245, 158, 11, 0.45)',
        boxShadow: '0 14px 40px rgba(245, 158, 11, 0.14)',
        borderRadius: '16px',
        padding: '22px',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px'
      }}
    >
      <div className="flex-between" style={{ flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: '10px',
            background: 'rgba(245, 158, 11, 0.15)', border: '1px solid rgba(245, 158, 11, 0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b'
          }}>
            <Sliders size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '17px', fontWeight: 900, color: '#ffffff', margin: 0 }}>
              Customize My Workout
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '2px 0 0' }}>
              Smart rule-based recommendation engine tailored to your body, equipment, recovery &amp; goals
            </p>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Customize My Workout"
            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Body & Schedule Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
        <div>
          <label className="form-label" style={{ fontSize: '11px' }}>Age</label>
          <input
            type="number"
            min={14}
            max={90}
            className="form-input"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
          />
        </div>

        <div>
          <label className="form-label" style={{ fontSize: '11px' }}>Gender (Optional)</label>
          <select
            className="form-select"
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
          >
            <option value="Unspecified">Prefer not to say</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Non-binary">Non-binary</option>
          </select>
        </div>

        <div>
          <label className="form-label" style={{ fontSize: '11px' }}>Height (cm)</label>
          <input
            type="number"
            min={120}
            max={230}
            className="form-input"
            value={form.heightCm}
            onChange={(e) => setForm({ ...form, heightCm: Number(e.target.value) })}
          />
        </div>

        <div>
          <label className="form-label" style={{ fontSize: '11px' }}>Weight (kg)</label>
          <input
            type="number"
            min={35}
            max={220}
            className="form-input"
            value={form.weightKg}
            onChange={(e) => setForm({ ...form, weightKg: Number(e.target.value) })}
          />
        </div>
      </div>

      {/* Core Training Parameters */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '12px' }}>
        <div>
          <label className="form-label" style={{ fontSize: '11px' }}>Fitness Level</label>
          <select
            className="form-select"
            value={form.fitnessLevel}
            onChange={(e) => setForm({ ...form, fitnessLevel: e.target.value })}
          >
            {LEVEL_OPTIONS.map((lvl) => <option key={lvl} value={lvl}>{lvl}</option>)}
          </select>
        </div>

        <div>
          <label className="form-label" style={{ fontSize: '11px' }}>Fitness Goal</label>
          <select
            className="form-select"
            value={form.fitnessGoal}
            onChange={(e) => setForm({ ...form, fitnessGoal: e.target.value })}
          >
            {GOAL_OPTIONS.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        <div>
          <label className="form-label" style={{ fontSize: '11px' }}>Available Equipment</label>
          <select
            className="form-select"
            value={form.availableEquipment}
            onChange={(e) => setForm({ ...form, availableEquipment: e.target.value })}
          >
            {EQUIPMENT_OPTIONS.map((eq) => <option key={eq} value={eq}>{eq}</option>)}
          </select>
        </div>

        <div>
          <label className="form-label" style={{ fontSize: '11px' }}>Preferred Training Split</label>
          <select
            className="form-select"
            value={form.preferredSplit}
            onChange={(e) => setForm({ ...form, preferredSplit: e.target.value })}
          >
            {SPLIT_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Frequency, Duration, Intensity */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '12px' }}>
        <div>
          <label className="form-label" style={{ fontSize: '11px' }}>Workout Days / Week</label>
          <select
            className="form-select"
            value={form.workoutDaysPerWeek}
            onChange={(e) => setForm({ ...form, workoutDaysPerWeek: Number(e.target.value) })}
          >
            {[2, 3, 4, 5, 6].map((d) => (
              <option key={d} value={d}>{d} Days / Week ({7 - d} Rest Days)</option>
            ))}
          </select>
        </div>

        <div>
          <label className="form-label" style={{ fontSize: '11px' }}>Session Duration</label>
          <select
            className="form-select"
            value={form.sessionDurationMinutes}
            onChange={(e) => setForm({ ...form, sessionDurationMinutes: Number(e.target.value) })}
          >
            {DURATION_OPTIONS.map((m) => (
              <option key={m} value={m}>{m} Minutes</option>
            ))}
          </select>
        </div>

        <div>
          <label className="form-label" style={{ fontSize: '11px' }}>Desired Intensity</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
            {INTENSITY_OPTIONS.map((lvl) => {
              const active = form.desiredIntensity === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setForm({ ...form, desiredIntensity: lvl })}
                  style={{
                    padding: '9px 6px',
                    borderRadius: '8px',
                    border: active ? '1px solid #f59e0b' : '1px solid var(--border-color)',
                    background: active ? 'rgba(245, 158, 11, 0.2)' : 'var(--bg-secondary)',
                    color: active ? '#fbbf24' : 'var(--text-secondary)',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Target Muscle Groups */}
      <div>
        <label className="form-label" style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Dumbbell size={13} color="#f59e0b" />
          <span>Target Muscle Groups (select priority areas)</span>
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
          {MUSCLE_OPTIONS.map((muscle) => {
            const selected = form.targetMuscleGroups.includes(muscle);
            return (
              <button
                key={muscle}
                type="button"
                onClick={() => toggleMuscle(muscle)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '20px',
                  border: selected ? '1px solid #f59e0b' : '1px solid rgba(255,255,255,0.12)',
                  background: selected ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255,255,255,0.03)',
                  color: selected ? '#fde68a' : 'var(--text-muted)',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                {selected && <Check size={12} />}
                <span>{muscle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Injuries / Limitations */}
      <div>
        <label className="form-label" style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ShieldAlert size={13} color="#38bdf8" />
          <span>Injuries or Exercise Limitations (Optional)</span>
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', margin: '6px 0 8px' }}>
          {INJURY_CHIPS.map((inj) => {
            const active = (form.injuries || '').toLowerCase().includes(inj.toLowerCase());
            return (
              <button
                key={inj}
                type="button"
                onClick={() => toggleInjuryChip(inj)}
                style={{
                  padding: '4px 10px',
                  borderRadius: '14px',
                  border: active ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.1)',
                  background: active ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
                  color: active ? '#7dd3fc' : 'var(--text-muted)',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {active ? `Avoid ${inj} strain ✓` : inj}
              </button>
            );
          })}
        </div>
        <input
          type="text"
          className="form-input"
          placeholder="e.g. Left knee discomfort, avoid overhead pressing..."
          value={form.injuries}
          onChange={(e) => setForm({ ...form, injuries: e.target.value })}
        />
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', flexWrap: 'wrap' }}>
        <button
          type="submit"
          disabled={generating}
          className="btn btn-primary"
          style={{
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            color: '#080c14',
            fontWeight: 900,
            padding: '10px 22px',
            fontSize: '13px',
            gap: '8px',
            boxShadow: '0 6px 20px rgba(245, 158, 11, 0.35)'
          }}
        >
          {generating ? <RefreshCw size={15} className="spin" /> : <Sparkles size={15} />}
          <span>{generating ? 'Generating Plan...' : (isPersonalized ? 'Regenerate Plan' : 'Generate My Workout')}</span>
        </button>
      </div>
    </form>
  );
};
