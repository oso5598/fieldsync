// components/users/TempPasswordModal.jsx
import React, { useState } from 'react';

function TempPasswordModal({ userName, tempPassword, onClose }) {
  const [copied, setCopied] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(tempPassword);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '16px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '28px',
        maxWidth: '420px',
        width: '100%',
        boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <span style={{ fontSize: '20px' }}>✅</span>
          <h3 style={{ margin: 0, fontSize: '17px', color: '#1a202c' }}>Account created for {userName}</h3>
        </div>

        <p style={{ fontSize: '13px', color: '#6b7280', margin: '12px 0 8px 0' }}>
          Temporary password
        </p>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: '#f3f4f6',
          border: '1px solid #d1d5db',
          borderRadius: '8px',
          padding: '10px 14px'
        }}>
          <span style={{
            fontFamily: 'monospace',
            fontSize: '18px',
            fontWeight: '700',
            letterSpacing: '2px',
            color: '#1a202c',
            flex: 1
          }}>
            {tempPassword}
          </span>
          <button
            onClick={handleCopy}
            style={{
              background: copied ? '#0b7e4b' : '#1e3a5f',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '6px 12px',
              fontSize: '12px',
              fontWeight: '600',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>

        <p style={{ fontSize: '13px', color: '#6b7280', margin: '16px 0 0 0' }}>
          They'll be prompted to set a new password on first login.
        </p>

        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginTop: '20px',
          fontSize: '13px',
          color: '#374151',
          cursor: 'pointer'
        }}>
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
          />
          I've saved or shared this password
        </label>

        <button
          onClick={onClose}
          disabled={!confirmed}
          style={{
            width: '100%',
            marginTop: '16px',
            padding: '12px',
            background: confirmed ? '#1e3a5f' : '#d1d5db',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: confirmed ? 'pointer' : 'not-allowed'
          }}
        >
          Done
        </button>
      </div>
    </div>
  );
}

export default TempPasswordModal;