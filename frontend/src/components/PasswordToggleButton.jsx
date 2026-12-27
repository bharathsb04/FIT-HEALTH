import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

/**
 * Accessible show/hide password toggle button positioned inside password inputs.
 */
export const PasswordToggleButton = ({ visible, onToggle }) => (
  <button
    type="button"
    className="password-toggle-btn"
    onClick={onToggle}
    aria-label={visible ? 'Hide password' : 'Show password'}
    aria-pressed={visible}
    title={visible ? 'Hide password' : 'Show password'}
  >
    {visible ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
  </button>
);
